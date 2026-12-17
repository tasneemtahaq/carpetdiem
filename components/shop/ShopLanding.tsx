"use client";

import Link from "next/link";
import { Suspense } from "react";
import { PRODUCTS } from "@/lib/shop-data";
import ProductBrowser from "./ProductBrowser";
import CollectionsCarousel from "./CollectionsCarousel";
import { useLanguage } from "./LanguageProvider";

// The /shop page
export default function ShopLanding() {
  const { t } = useLanguage();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" style={{ backgroundImage: "url(/images/shop/hero.jpg)" }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="sh-eyebrow hero-eyebrow">{t("shop.theCollection")}</p>
          <h1 className="hero-title">{t("shop.heroTitle")}</h1>
          <div className="hero-actions">
            <Link href="#all" className="sh-btn sh-btn-light">
              {t("shop.shopCollection")}
            </Link>
            <Link href="/shop/gifting" className="sh-btn sh-btn-ghost">
              {t("shop.discoverGifting")}
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Collections ---------- */}
      <CollectionsCarousel />

      {/* ---------- All products with search, filters and sort ---------- */}
      <Suspense fallback={<div className="pb pb-loading">{t("pb.loading")}</div>}>
        <ProductBrowser products={PRODUCTS} id="all" />
      </Suspense>

      {/* ---------- Gifting banner ---------- */}
      <section className="split">
        <div className="split-img" style={{ backgroundImage: "url(/images/shop/gifting/hero.jpg)" }} />
        <div className="split-text">
          <p className="sh-eyebrow">{t("nav.gifting")}</p>
          <h2 className="sh-section-title">{t("shop.giftTitle")}</h2>
          <p className="sh-body">{t("shop.giftText")}</p>
          <Link href="/shop/gifting" className="sh-btn">
            {t("shop.exploreGifts")}
          </Link>
        </div>
      </section>

      {/* ---------- Bespoke banner ---------- */}
      <section className="band">
        <p className="sh-eyebrow band-eyebrow">{t("shop.bespoke")}</p>
        <h2 className="band-title">{t("shop.bespokeTitle")}</h2>
        <p className="band-text">{t("shop.bespokeText")}</p>
        <Link href="/bespoke" className="sh-btn sh-btn-light">
          {t("shop.bespokeCta")}
        </Link>
      </section>
    </>
  );
}