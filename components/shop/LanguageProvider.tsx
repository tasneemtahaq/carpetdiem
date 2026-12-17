"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import {
  COLLECTION_AR,
  DICTIONARY,
  formatPrice,
  OCCASION_AR,
  PRICE_RANGE_AR,
  PRODUCT_AR,
  type Lang,
  type TKey,
} from "@/lib/i18n";
import { COLLECTIONS, OCCASIONS, PRICE_RANGES } from "@/lib/shop-data";

// Remembers the chosen language in the visitor's browser
const STORAGE_KEY = "cd-lang";
const listeners = new Set<() => void>();

function read(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}
function write(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage not available */
  }
  listeners.forEach((l) => l());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

type LanguageValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (key: TKey) => string;
  price: (n: number) => string;
  collection: (slug: string) => string;
  tagline: (slug: string) => string;
  occasion: (slug: string) => string;
  product: (slug: string, englishName: string) => string;
  priceRange: (id: string) => string;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // English on the server; the saved language in the browser
  const lang: Lang = useSyncExternalStore(subscribe, read, () => "en" as Lang);
  const ar = lang === "ar";

  const value: LanguageValue = {
    lang,
    dir: ar ? "rtl" : "ltr",
    setLang: write,
    t: (key) => DICTIONARY[lang][key] ?? DICTIONARY.en[key],
    price: (n) => formatPrice(n, lang),
    collection: (slug) =>
      (ar && COLLECTION_AR[slug]?.name) || COLLECTIONS.find((c) => c.slug === slug)?.name || slug,
    tagline: (slug) =>
      (ar && COLLECTION_AR[slug]?.tagline) || COLLECTIONS.find((c) => c.slug === slug)?.tagline || "",
    occasion: (slug) => (ar && OCCASION_AR[slug]) || OCCASIONS.find((o) => o.slug === slug)?.name || slug,
    product: (slug, englishName) => (ar && PRODUCT_AR[slug]) || englishName,
    priceRange: (id) => (ar && PRICE_RANGE_AR[id]) || PRICE_RANGES.find((r) => r.id === id)?.label || id,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

// The outer box of every shop page: sets right-to-left for Arabic
export function ShopRoot({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const { lang, dir } = useLanguage();
  return (
    <div className={`shop-root ${className}`} dir={dir} lang={lang}>
      {children}
    </div>
  );
}

// The EN / العربية button
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <button
      type="button"
      className={`sh-lang ${className}`}
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      aria-label={t("lang.switchLabel")}
      lang={lang === "ar" ? "en" : "ar"}
    >
      {t("lang.switch")}
    </button>
  );
}