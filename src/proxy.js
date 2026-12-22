import { NextResponse } from "next/server";

// Same base as fetchAPI (lib/api/strapi.js): on the server the CMS is reached through its private address
// (STRAPI_INTERNAL_URL) when set. The live server cannot always reach its own public URL; with that URL the
// list below never loaded, so no "Flexible page" layout and no CMS redirect was ever applied.
const STRAPI_URL =
  process.env.STRAPI_INTERNAL_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1337";
const TTL = 30_000; // how long the list counts as fresh
const TIMEOUT = 3_000; // never hold a page request longer than this on the CMS
// first segments under /ai-enabled that are static pages (src/app/ai-enabled/<name>), not school slugs
const STATIC_AI_ENABLED = new Set([
  "BSC-nursing",
  "achievements",
  "contact",
  "faculty",
  "hod-message",
  "industry-connect",
  "laboratory",
  "library",
  "news-events",
  "overview",
  "placement",
  "program-offered",
  "student-chapters",
]);
let cache = { at: 0, paths: [], loaded: false };
let inFlight = null; // one shared refresh at a time, so requests never pile up on the CMS

async function fetchPaths(preview) {
  const res = await fetch(`${STRAPI_URL}/api/flexible-overrides`, {
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT),
    headers:
      preview && process.env.PREVIEW_SECRET
        ? { "x-preview-secret": process.env.PREVIEW_SECRET }
        : {},
  });
  if (!res.ok) throw new Error(`flexible-overrides ${res.status}`);
  return res.json();
}

function refresh() {
  if (!inFlight) {
    inFlight = fetchPaths(false)
      .then((paths) => {
        cache = { at: Date.now(), paths, loaded: true };
        return paths;
      })
      .catch(() => cache.paths) // keep the last known list if the CMS is slow or down
      .finally(() => {
        inFlight = null;
      });
  }
  return inFlight;
}

// Paths of the pages whose "Page Layout" is "Flexible page" in the CMS.
// Visitors are served from the cached list while it refreshes in the background (only the very
// first request waits). Preview (Draft Mode) requests always read the drafts.
async function getPaths(preview) {
  if (preview) {
    try {
      return await fetchPaths(true);
    } catch {
      return [];
    }
  }
  if (!cache.loaded) return refresh();
  if (Date.now() - cache.at >= TTL) refresh();
  return cache.paths;
}

// Redirects managed in the CMS ("Redirect" collection): old URL -> new URL. Same stale-while-revalidate
// caching as above, so a slow CMS never delays a page.
let rulesCache = { at: 0, rules: [], loaded: false };
let rulesInFlight = null;

function refreshRules() {
  if (!rulesInFlight) {
    rulesInFlight = fetch(`${STRAPI_URL}/api/redirect-rules`, {
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT),
    })
      .then((res) =>
        res.ok
          ? res.json()
          : Promise.reject(new Error(`redirect-rules ${res.status}`)),
      )
      .then((rules) => {
        rulesCache = { at: Date.now(), rules, loaded: true };
        return rules;
      })
      .catch(() => rulesCache.rules)
      .finally(() => {
        rulesInFlight = null;
      });
  }
  return rulesInFlight;
}

async function getRules() {
  if (!rulesCache.loaded) return refreshRules();
  if (Date.now() - rulesCache.at >= TTL) refreshRules();
  return rulesCache.rules;
}

// Finds the CMS redirect for this request. "/old/*" matches everything below /old, and "*" in the
// new URL is replaced by the matched rest. A rule with "?x=1" only matches that query string.
function matchRule(rules, pathname, search) {
  const path = (
    decodeURIComponent(pathname).replace(/\/+$/, "") || "/"
  ).toLowerCase();
  const withQuery = search ? `${path}${search.toLowerCase()}` : path;
  for (const rule of rules) {
    const from = String(rule.from || "").toLowerCase();
    if (from.endsWith("/*")) {
      const base = from.slice(0, -2);
      if (path === base || path.startsWith(`${base}/`)) {
        const rest = decodeURIComponent(pathname)
          .slice(base.length)
          .replace(/^\/+/, "");
        return { to: rule.to.replace("*", rest), status: rule.status };
      }
    } else if (from === withQuery || from === path) {
      return { to: rule.to, status: rule.status };
    }
  }
  return null;
}

export async function proxy(request) {
  const rawPath = request.nextUrl.pathname;

  // Redirect old national-ranking URLs.
  if (/^\/national-Ranking(\/|$)/.test(rawPath)) {
    const url = request.nextUrl.clone();
    url.pathname = rawPath.replace(/^\/national-Ranking/, "/national-ranking");
    return NextResponse.redirect(url, 308);
  }

  // Redirect old AI-enabled department/programme URLs.
  const aiMatch = rawPath.match(/^\/ai-enabled\/([^/]+)\/.+/);

  if (aiMatch && !STATIC_AI_ENABLED.has(aiMatch[1])) {
    const url = request.nextUrl.clone();
    url.pathname = rawPath.replace(/^\/ai-enabled\//, "/schools/");
    return NextResponse.redirect(url, 308);
  }

  const preview = request.cookies.has("__prerender_bypass");
  const path = decodeURIComponent(rawPath).replace(/\/+$/, "") || "/";

  // Load redirect rules and flexible-page paths concurrently.
  const [rules, paths] = await Promise.all([getRules(), getPaths(preview)]);

  // Apply CMS redirects.
  const hit = matchRule(rules, rawPath, request.nextUrl.search);

  if (hit) {
    const target = /^https?:\/\//i.test(hit.to)
      ? new URL(hit.to)
      : new URL(hit.to, request.url);

    const response = NextResponse.redirect(
      target,
      hit.status === 307 ? 307 : 308,
    );

    response.headers.set("Cache-Control", "public, max-age=300");

    return response;
  }

  // Only rewrite pages marked as Flexible Page in Strapi.
  if (!paths.includes(path)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/custom-layout";
  url.search = `?path=${encodeURIComponent(path)}`;

  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api|_next|uploads|preview-mode|custom-layout|favicon.ico|robots.txt|.*\\..*).*)",
    // Old document links (e.g. /images/University/AICTE_2026.pdf) contain a dot, so the pattern above skips
    // them. Let them through so CMS redirects can catch them; with no rule the proxy just calls next().
    "/(.*\\.(?:pdf|docx?|xlsx?|pptx?))",
  ],
};
