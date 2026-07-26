import { createContext, useContext, useState, useMemo, useCallback } from "react";
import { TRANSLATIONS } from "./translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = window.localStorage.getItem("buonacasa_lang");
    return saved === "en" ? "en" : "it";
  });

  const changeLang = useCallback((next) => {
    setLang(next);
    window.localStorage.setItem("buonacasa_lang", next);
  }, []);

  const t = useCallback(
    (key) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.it[key] ?? key,
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang: changeLang, t }), [lang, changeLang, t]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
