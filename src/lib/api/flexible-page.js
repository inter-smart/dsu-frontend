import { fetchAPI, slugPath } from "./strapi";

// Page list: [{ title, slug }]
export async function getFlexiblePages() {
  return fetchAPI("/api/flexible-pages");
}

// Full page by slug: { title, slug, seo, hero, sections: [{ id, component, data }] }
// A slug is unique only within the school / department / programme the page belongs to, so pages that
// belong to one are asked for with that owner: owner = "school" | "department" | "programme", ownerSlug =
// its slug (plain strings, so React `cache` can key on them). Without an owner the standalone page is meant;
// when the owner has no such page, the plain lookup still answers (callers redirect to the page's real address).
export async function getFlexiblePageBySlug(slug, owner, ownerSlug) {
  if (owner && ownerSlug) {
    const scoped = await fetchAPI(slugPath("/api/flexible-pages", slug), { [owner]: ownerSlug });
    if (scoped) return scoped;
  }
  return fetchAPI(slugPath("/api/flexible-pages", slug));
}
