import type { Language, Messages } from "@/lib/i18n";

export type I18n = {
  language: Language;
  /** all text of the current language */
  m: Messages;
  /** one interface text, with its `{name}` slots filled */
  t: (key: keyof Messages["ui"], values?: Record<string, string | number>) => string;
  /** a number written the way the current language writes it */
  num: (value: number, digits?: number) => string;
  choose: (language: Language) => void;
};
