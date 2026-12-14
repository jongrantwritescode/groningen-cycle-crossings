import { useCallback, useEffect, useMemo, useState } from "react";

import { I18nContext, makeI18n } from "@/hooks/use-i18n";
import {
  LANGUAGE_EVENT,
  LANGUAGE_KEY,
  loadLanguage,
  saveLanguage,
} from "@/lib/language-preference";

import type { ReactNode } from "react";
import type { Language } from "@/lib/i18n";

/** I18nProvider - Starts in English for the server render, then switches to the saved or browser language. */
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
  const value = useMemo(() => makeI18n(language, choose), [language, choose]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
