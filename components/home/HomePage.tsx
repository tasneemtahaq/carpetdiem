"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, PRODUCTS } from "@/lib/shop-data";
import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import ProductCard from "@/components/shop/ProductCard";
import { useLanguage } from "@/components/shop/LanguageProvider";
import "./home.css";

// ============================================================
//  HOMEPAGE — "Centred magazine" layout
//  title → new arrivals → gifting → 3 collections → about us → favourites
//  ⚠️ The words are in lib/i18n.ts (English and Arabic)
// ============================================================

const TOP_COLLECTIONS = COLLECTIONS.slice(0, 3);
const NEW_ARRIVALS = [...PRODUCTS].sort((a, b) => b.addedOn.localeCompare(a.addedOn)).slice(0, 4);
const GIFTS = PRODUCTS.filter((p) => p.giftable && !NEW_ARRIVALS.includes(p)).slice(0, 4);
const FAVOURITES = [...PRODUCTS]
  .filter((p) => !NEW_ARRIVALS.includes(p))
  .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
  .slice(0, 4);

export default function HomePage() {
  const { t, collection, tagline } = useLanguage();

  return (
    <>
      <ShopHeader />

      <main>
        {/* ---------- 1. Short title ---------- */}
        <section className="mg-intro">
          <p className="mg-eyebrow mg-rise" style={{ animationDelay: "0.1s" }}>
            {t("home.eyebrow")}
          </p>
          <h1 className="mg-title mg-rise" style={{ animationDelay: "0.25s" }}>
            {t("home.title1")} <em>{t("home.title2")}</em> {t("home.title3")}
          </h1>
        </section>

        {/* ---------- 2. New arrivals ---------- */}
        <ProductRow eyebrow={t("home.newArrivals")} title={t("home.latest")} products={NEW_ARRIVALS} button={t("home.viewAll")} first />

        {/* ---------- 3. Gifting ---------- */}
        <ProductRow
          eyebrow={t("home.giftReady")}
          title={t("home.gifting")}
          products={GIFTS}
          href="/shop/gifting"
          button={t("home.viewGifts")}
        />

        {/* ---------- 4. Three collections ---------- */}
        <section className="mg-section">
          <Reveal className="mg-head">
            <p className="mg-eyebrow">{t("home.collections")}</p>
            <h2 className="mg-h2">{t("home.findPiece")}</h2>
          </Reveal>
          <div className="mg-collections">
            {TOP_COLLECTIONS.map((c, i) => (
              <Reveal key={c.slug} delay={i * 110}>
                <Link href={`/shop/products?collection=${c.slug}`} className="mg-col">
                  <div className="mg-col-media">
                    <div className="mg-col-img" style={{ backgroundImage: `url(${c.image})` }} />
                  </div>
                  <p className="mg-col-name">{collection(c.slug)}</p>
                  <p className="mg-col-tag">{tagline(c.slug)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- 5. About us ---------- */}
        <section className="mg-about-wrap" id="about">
          <Reveal className="mg-about">
            <p className="mg-eyebrow">{t("home.aboutUs")}</p>
            <h2 className="mg-h2">{t("home.ourStory")}</h2>
            {/* sample text — edit it in lib/i18n.ts (home.aboutLead and home.aboutText) */}
            <p className="mg-about-lead">{t("home.aboutLead")}</p>
            <p className="mg-about-text">{t("home.aboutText")}</p>
            <Link href="/about" className="mg-link">
              {t("home.readMore")}
            </Link>
          </Reveal>
        </section>

        {/* ---------- 6. Customer favourites ---------- */}
        <ProductRow eyebrow={t("home.bestRated")} title={t("home.favourites")} products={FAVOURITES} button={t("home.viewAll")} last />
      </main>

      <ShopFooter />
    </>
  );
}

// ---------- a row of 4 products with a "View all" button ----------
function ProductRow({
  eyebrow,
  title,
  products,
  href = "/shop/products",
  button,
  first = false,
  last = false,
}: {
  eyebrow: string;
  title: string;
  products: typeof PRODUCTS;
  href?: string;
  button: string;
  first?: boolean;
  last?: boolean;
}) {
  return (
    <section className={`mg-section ${first ? "mg-section-first" : ""} ${last ? "mg-section-last" : ""}`}>
      <Reveal className="mg-head">
        <p className="mg-eyebrow">{eyebrow}</p>
        <h2 className="mg-h2">{title}</h2>
      </Reveal>
      <div className="mg-grid">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
      <div className="mg-center">
        <Link href={href} className="sh-btn sh-btn-outline">
          {button}
        </Link>
      </div>
    </section>
  );
}

// ---------- fades things in as you scroll ----------
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mg-reveal ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}