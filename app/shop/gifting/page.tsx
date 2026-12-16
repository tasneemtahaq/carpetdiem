import Link from "next/link";
import { Suspense } from "react";
import { GIFT_SERVICES, OCCASIONS, PRICE_RANGES, PRODUCTS, WHATSAPP_NUMBER } from "@/lib/shop-data";
import ProductBrowser from "@/components/shop/ProductBrowser";

export const metadata = {
  title: "Gifting",
  description: "Gift-ready carpet artworks for every occasion.",
};

const GIFT_PRODUCTS = PRODUCTS.filter((p) => p.giftable);

export default function GiftingPage() {
  return (
    <>
      {/* ---------- Breadcrumb ---------- */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span aria-current="page">Gifting</span>
      </nav>

      {/* ---------- Hero ---------- */}
      <section className="gift-hero">
        <div className="gift-hero-text">
          <p className="sh-eyebrow">Gifting</p>
          <h1 className="gift-hero-title">The Art of Gifting</h1>
          <p className="sh-body">
            A piece of art becomes part of someone&apos;s home and their story. Find a gift they will
            live with for years.
          </p>
          <Link href="#gifts" className="sh-btn">
            Shop gifts
          </Link>
        </div>
        <div className="gift-hero-img" style={{ backgroundImage: "url(/images/shop/gifting/hero.jpg)" }} />
      </section>

      {/* ---------- Shop by occasion ---------- */}
      <section className="occ">
        <div className="occ-head">
          <p className="sh-eyebrow">Occasions</p>
          <h2 className="sh-section-title">Gifts for every occasion</h2>
        </div>
        <div className="occ-grid">
          {OCCASIONS.map((o) => (
            <Link key={o.slug} href={`/shop/gifting?occasion=${o.slug}#gifts`} className="occ-card">
              <div className="occ-img" style={{ backgroundImage: `url(${o.image})` }} />
              <p className="occ-name">{o.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Shop by budget ---------- */}
      <section className="budget">
        <p className="sh-eyebrow">Gifts by budget</p>
        <div className="budget-row">
          {PRICE_RANGES.map((r) => (
            <Link key={r.id} href={`/shop/gifting?budget=${r.id}#gifts`} className="budget-chip">
              {r.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Gift products with filters ---------- */}
      <Suspense fallback={<div className="pb pb-loading">Loading gifts…</div>}>
        <ProductBrowser products={GIFT_PRODUCTS} heading="Gift-ready artworks" showOccasion id="gifts" />
      </Suspense>

      {/* ---------- Gift services ---------- */}
      <section className="services">
        {GIFT_SERVICES.map((s, i) => (
          <div key={s.title} className="service">
            <p className="service-num">0{i + 1}</p>
            <h3 className="service-title">{s.title}</h3>
            <p className="sh-body">{s.text}</p>
          </div>
        ))}
      </section>

      {/* ---------- Corporate gifting ---------- */}
      <section className="band">
        <p className="sh-eyebrow band-eyebrow">Corporate gifting</p>
        <h2 className="band-title">Gifts for clients and teams</h2>
        <p className="band-text">
          Planning gifts for your company? Tell us what you need and we will help you choose.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello, I'd like to ask about corporate gifting.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="sh-btn sh-btn-light"
        >
          Enquire on WhatsApp
        </a>
      </section>
    </>
  );
}