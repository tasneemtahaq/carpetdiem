"use client";

import Link from "next/link";
import { Suspense } from "react";
import { OCCASIONS, PRICE_RANGES, PRODUCTS, WHATSAPP_NUMBER } from "@/lib/shop-data";
import type { TKey } from "@/lib/i18n";
import ProductBrowser from "./ProductBrowser";
import { useLanguage } from "./LanguageProvider";

const GIFT_PRODUCTS = PRODUCTS.filter((p) => p.giftable);

// ⚠️ Confirm these services with the client before going live
const SERVICES: { title: TKey; text: TKey }[] = [
  { title: "gift.s1.title", text: "gift.s1.text" },
  { title: "gift.s2.title", text: "gift.s2.text" },
  { title: "gift.s3.title", text: "gift.s3.text" },
];

// The /shop/gifting page
export default function GiftingView() {
  const { t, occasion, priceRange } = useLanguage();

  return (
    <>
      {/* ---------- Breadcrumb ---------- */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop/products">{t("pl.shop")}</Link>
        <span>/</span>
        <span aria-current="page">{t("nav.gifting")}</span>
      </nav>

      {/* ---------- Hero ---------- */}
      <section className="gift-hero">
        <div className="gift-hero-text">
          <p className="sh-eyebrow">{t("nav.gifting")}</p>
          <h1 className="gift-hero-title">{t("gift.title")}</h1>
          <p className="sh-body">{t("gift.text")}</p>
          <Link href="#gifts" className="sh-btn">
            {t("gift.shopGifts")}
          </Link>
        </div>
        <div className="gift-hero-img" style={{ backgroundImage: "url(/images/shop/gifting/hero.jpg)" }} />
      </section>

      {/* ---------- Shop by occasion ---------- */}
      <section className="occ">
        <div className="occ-head">
          <p className="sh-eyebrow">{t("gift.occasions")}</p>
          <h2 className="sh-section-title">{t("gift.forEvery")}</h2>
        </div>
        <div className="occ-grid">
          {OCCASIONS.map((o) => (
            <Link key={o.slug} href={`/shop/gifting?occasion=${o.slug}#gifts`} className="occ-card">
              <div className="occ-img" style={{ backgroundImage: `url(${o.image})` }} />
              <p className="occ-name">{occasion(o.slug)}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Shop by budget ---------- */}
      <section className="budget">
        <p className="sh-eyebrow">{t("gift.byBudget")}</p>
        <div className="budget-row">
          {PRICE_RANGES.map((r) => (
            <Link key={r.id} href={`/shop/gifting?budget=${r.id}#gifts`} className="budget-chip">
              {priceRange(r.id)}
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Gift products with filters ---------- */}
      <Suspense fallback={<div className="pb pb-loading">{t("pb.loading")}</div>}>
        <ProductBrowser products={GIFT_PRODUCTS} heading={t("gift.giftReady")} showOccasion id="gifts" />
      </Suspense>

      {/* ---------- Gift services ---------- */}
      <section className="services">
        {SERVICES.map((s, i) => (
          <div key={s.title} className="service">
            <p className="service-num">0{i + 1}</p>
            <h3 className="service-title">{t(s.title)}</h3>
            <p className="sh-body">{t(s.text)}</p>
          </div>
        ))}
      </section>

      {/* ---------- Corporate gifting ---------- */}
      <section className="band">
        <p className="sh-eyebrow band-eyebrow">{t("gift.corporate")}</p>
        <h2 className="band-title">{t("gift.corporateTitle")}</h2>
        <p className="band-text">{t("gift.corporateText")}</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("gift.whatsappMsg"))}`}
          target="_blank"
          rel="noopener noreferrer"
          className="sh-btn sh-btn-light"
        >
          {t("gift.enquire")}
        </a>
      </section>
    </>
  );
}