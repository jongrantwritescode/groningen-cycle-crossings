import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { fill, messages, type Language, type Messages } from "@/lib/i18n";
import {
  LANGUAGE_EVENT,
  LANGUAGE_KEY,
  loadLanguage,
  saveLanguage,
} from "@/lib/language-preference";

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

function make(language: Language, choose: (language: Language) => void): I18n {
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
const I18nContext = createContext<I18n>(make("en", () => {}));

/** Starts in English for the server render, then switches to the saved or browser language. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    const sync = () => setLanguage(loadLanguage());
    const onStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_KEY || event.key === null) sync();
    };
    sync();
    window.addEventListener(LANGUAGE_EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(LANGUAGE_EVENT, sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const choose = useCallback((next: Language) => {
    saveLanguage(next);
    setLanguage(next);
  }, []);
  const value = useMemo(() => make(language, choose), [language, choose]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  return useContext(I18nContext);
}
