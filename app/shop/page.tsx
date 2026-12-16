import Link from "next/link";
import { Suspense } from "react";
import { PRODUCTS } from "@/lib/shop-data";
import ProductBrowser from "@/components/shop/ProductBrowser";
import CollectionsCarousel from "@/components/shop/CollectionsCarousel";

export const metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" style={{ backgroundImage: "url(/images/shop/hero.jpg)" }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="sh-eyebrow hero-eyebrow">The Collection</p>
          <h1 className="hero-title">Art for the spaces you love</h1>
          <div className="hero-actions">
            <Link href="#all" className="sh-btn sh-btn-light">
              Shop the collection
            </Link>
            <Link href="/shop/gifting" className="sh-btn sh-btn-ghost">
              Discover gifting
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Collections ---------- */}
      <CollectionsCarousel />

      {/* ---------- All products with search, filters and sort ---------- */}
      <Suspense fallback={<div className="pb pb-loading">Loading artworks…</div>}>
        <ProductBrowser products={PRODUCTS} id="all" />
      </Suspense>

      {/* ---------- Gifting banner ---------- */}
      <section className="split">
        <div className="split-img" style={{ backgroundImage: "url(/images/shop/gifting/hero.jpg)" }} />
        <div className="split-text">
          <p className="sh-eyebrow">Gifting</p>
          <h2 className="sh-section-title">The art of gifting</h2>
          <p className="sh-body">
            Thoughtful pieces for housewarmings, weddings, Eid and every celebration in between.
          </p>
          <Link href="/shop/gifting" className="sh-btn">
            Explore gifts
          </Link>
        </div>
      </section>

      {/* ---------- Bespoke banner ---------- */}
      <section className="band">
        <p className="sh-eyebrow band-eyebrow">Bespoke</p>
        <h2 className="band-title">Your story, made into art</h2>
        <p className="band-text">Share a photograph or an idea, and we will create a piece that is entirely yours.</p>
        <Link href="/bespoke" className="sh-btn sh-btn-light">
          Start a bespoke piece
        </Link>
      </section>
    </>
  );
}