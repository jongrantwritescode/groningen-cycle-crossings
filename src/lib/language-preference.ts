import { isLanguage, languages } from "@/lib/i18n";

import type { Language } from "@/lib/i18n";

export const LANGUAGE_KEY = "fietswijs.language.v1";
export const LANGUAGE_EVENT = "fietswijs-language-changed";

/** The first of the browser's preferred languages that the site has, or English. */
export function detectLanguage(preferred: readonly string[]): Language {
  for (const tag of preferred) {
    const base = tag.toLowerCase().split("-")[0];
    const match = languages.find((l) => l.code === base);
    if (match) return match.code;
  }
  return "en";
}

/** Read only after hydration: the saved choice, else the browser's languages. */
export function loadLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // storage blocked: fall back to the browser's languages
  }
  const preferred =
    typeof navigator === "undefined" ? [] : (navigator.languages ?? [navigator.language]);
  return detectLanguage(preferred);
}

export function saveLanguage(language: Language): boolean {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, language);
    window.dispatchEvent(new Event(LANGUAGE_EVENT));
    return true;
  } catch {
    return false;
  }
}
