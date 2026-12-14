import { bg } from "./bg";
import { de } from "./de";
import { el } from "./el";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { nl } from "./nl";
import { pap } from "./pap";
import { ro } from "./ro";
import { tr } from "./tr";
import { zh } from "./zh";

import type { Messages } from "./en";
import type { Language } from "./types/Language";

export type { Language } from "./types/Language";

export type { Messages } from "./en";

/** Every language of the site, in the order the picker lists them; `name` is in the language itself. */
export const languages = [
  { code: "en", name: "English" },
  { code: "nl", name: "Nederlands" },
  { code: "de", name: "Deutsch" },
  { code: "pap", name: "Papiamentu" },
  { code: "zh", name: "中文（简体）" },
  { code: "ro", name: "Română" },
  { code: "it", name: "Italiano" },
  { code: "tr", name: "Türkçe" },
  { code: "bg", name: "Български" },
  { code: "es", name: "Español" },
  { code: "el", name: "Ελληνικά" },
  { code: "fr", name: "Français" },
] as const;
export const messages: Record<Language, Messages> = {
  en,
  nl,
  de,
  pap,
  zh,
  ro,
  it,
  tr,
  bg,
  es,
  el,
  fr,
};

export function isLanguage(value: unknown): value is Language {
  return languages.some((l) => l.code === value);
}

/** Fills `{name}` slots in a template; a slot without a value is left as it is. */
export function fill(template: string, values: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) =>
    name in values ? String(values[name]) : slot,
  );
}

/**
 * Whether to print the Dutch name beside a translated label: not when the page is in Dutch and the
 * label already says the same thing.
 */
export function showDutch(language: Language, label: string, dutch: string): boolean {
  return language !== "nl" || label.trim().toLowerCase() !== dutch.trim().toLowerCase();
}
