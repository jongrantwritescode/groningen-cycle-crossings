import { createContext, useContext } from "react";

import { fill, messages } from "@/lib/i18n";

import type { Language } from "@/lib/i18n";
import type { I18n } from "./types/I18n";

export type { I18n } from "./types/I18n";

/** use-i18n - The text of the site in the visitor's language: the context that holds it and the hook that reads it. */

export function makeI18n(language: Language, choose: (language: Language) => void): I18n {
  const m = messages[language];
  return {
    language,
    m,
    t: (key, values) => fill(m.ui[key], values),
    num: (value, digits = 0) =>
      value.toLocaleString(language, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }),
    choose,
  };
}

// outside a provider (tests, a stray render) the site reads in English
export const I18nContext = createContext<I18n>(makeI18n("en", () => {}));

export function useI18n(): I18n {
  return useContext(I18nContext);
}
