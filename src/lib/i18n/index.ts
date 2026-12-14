import { de } from "./de";
import { el } from "./el";
import { en, type Messages } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { nl } from "./nl";
import { tr } from "./tr";

export type { Messages } from "./en";

/** Every language of the site, in the order the picker lists them; `name` is in the language itself. */
export const languages = [
  { code: "en", name: "English" },
  { code: "nl", name: "Nederlands" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "el", name: "Ελληνικά" },
  { code: "tr", name: "Türkçe" },
] as const;

export type Language = (typeof languages)[number]["code"];

export const messages: Record<Language, Messages> = { en, nl, fr, de, es, el, tr };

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
