"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { ChevronDown, Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Header language picker, backed by the Google Translate website widget.
// Turned on/off from the CMS: Header > "Enable Translator".
// The site is written in English; the widget translates the page in the browser and remembers the
// choice in the "googtrans" cookie, so other pages open in the same language.

const PAGE_LANGUAGE = "en";
const ELEMENT_ID = "google_translate_element";
const CHANGE_EVENT = "dsu:translator-change";

// Languages offered in the picker: the original English page and Kannada.
const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "kn", label: "ಕನ್ನಡ" },
];
const TRANSLATED_CODES = LANGUAGES.map((l) => l.code)
  .filter((code) => code !== PAGE_LANGUAGE)
  .join(",");

const languageName = (code) =>
  LANGUAGES.find((l) => l.code === code)?.label || code;

// "googtrans" holds "/en/<target>"; no cookie means the original English page.
function readLanguage() {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
  const target = match ? decodeURIComponent(match[1]).split("/")[2] : "";
  return target || PAGE_LANGUAGE;
}

function subscribe(callback) {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
}

function useCurrentLanguage() {
  return useSyncExternalStore(subscribe, readLanguage, () => PAGE_LANGUAGE);
}

// Google sets the cookie on the host and on parent domains (".dsu.edu.in"), so clear every variant.
function clearLanguageCookie() {
  const expired = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  document.cookie = expired;
  const parts = window.location.hostname.split(".");
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    document.cookie = `${expired}; domain=${domain}`;
    document.cookie = `${expired}; domain=.${domain}`;
  }
}

function changeLanguage(code) {
  if (code === readLanguage()) return;
  clearLanguageCookie();

  if (code === PAGE_LANGUAGE) {
    // Restoring the original text is only reliable with a fresh load.
    window.location.reload();
    return;
  }

  document.cookie = `googtrans=/${PAGE_LANGUAGE}/${code}; path=/`;
  const combo = document.querySelector(".goog-te-combo");
  if (combo) {
    combo.value = code;
    combo.dispatchEvent(new Event("change"));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } else {
    // Widget not loaded yet (slow network / blocked): the cookie makes it translate on the next load.
    window.location.reload();
  }
}

// Google Translate replaces text nodes React still points to, and React then crashes with
// "Failed to execute 'removeChild' on 'Node'" on the next re-render. Ignore those stale calls.
// See https://github.com/facebook/react/issues/11538
function patchDomForTranslation() {
  if (typeof Node !== "function" || Node.prototype.__dsuTranslatePatched) return;
  Node.prototype.__dsuTranslatePatched = true;

  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child.parentNode !== this) return child;
    return removeChild.apply(this, arguments);
  };

  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) return newNode;
    return insertBefore.apply(this, arguments);
  };
}

/** Loads the Google widget once (hidden). Render a single instance, only when the translator is enabled. */
export function GoogleTranslateLoader() {
  // The widget is ~110 KB of script, so English visitors never download it. Picking a language sets the
  // cookie and reloads (see changeLanguage), and from then on the cookie makes this load it.
  const translated = useCurrentLanguage() !== PAGE_LANGUAGE;
  const included = `${PAGE_LANGUAGE},${TRANSLATED_CODES}`;

  useEffect(() => {
    patchDomForTranslation();
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        { pageLanguage: PAGE_LANGUAGE, includedLanguages: included, autoDisplay: false },
        ELEMENT_ID,
      );
    };
    // Script already on the page (client-side navigation back to a layout): init directly.
    if (window.google?.translate?.TranslateElement && !document.querySelector(".goog-te-combo")) {
      window.googleTranslateElementInit();
    }
  }, [included]);

  return (
    <>
      <div id={ELEMENT_ID} className="hidden" aria-hidden="true" />
      {/* Hide Google's own banner, tooltips and highlight; our dropdown replaces them. */}
      <style>{`
        .goog-te-banner-frame, iframe.skiptranslate, #goog-gt-tt, .goog-te-balloon-frame,
        .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf, .VIpgJd-yAWNEb-L7lbkb { display: none !important; }
        body { top: 0 !important; }
        .goog-text-highlight { background: none !important; box-shadow: none !important; }
      `}</style>
      {translated && (
        <Script
          id="google-translate"
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}

/** The language dropdown. `className` styles the trigger so it can match the surrounding bar. */
export function LanguageTranslator({ className, iconClassName }) {
  const current = useCurrentLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        nativeButton
        render={
          <button
            type="button"
            aria-label={`Translate page (current language: ${languageName(current)})`}
            className={cn("notranslate cursor-pointer", className)}
          />
        }
      >
        <Languages className={cn("size-3.5 sm:size-4 3xl:size-5 shrink-0", iconClassName)} aria-hidden="true" />
        <span className="uppercase">{current.split("-")[0]}</span>
        <ChevronDown className="size-3 shrink-0" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="notranslate w-auto min-w-36">
        {LANGUAGES.map(({ code, label }) => (
          <DropdownMenuItem
            key={code}
            lang={code}
            onClick={() => changeLanguage(code)}
            className={cn(code === current && "font-semibold text-(--basecolor)")}
          >
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
