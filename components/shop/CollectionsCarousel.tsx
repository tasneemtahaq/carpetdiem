"use client";

import Link from "next/link";
import { useRef } from "react";
import { COLLECTIONS } from "@/lib/shop-data";
import { useLanguage } from "./LanguageProvider";
import { ChevronIcon } from "./Icons";

export default function CollectionsCarousel() {
  const { t, dir, collection, tagline } = useLanguage();
  const track = useRef<HTMLDivElement>(null);

  // in Arabic the carousel runs right-to-left, so "next" moves the other way
  const scroll = (step: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const sign = dir === "rtl" ? -1 : 1;
    el.scrollBy({ left: step * sign * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="cc">
      <div className="cc-head">
        <div>
          <p className="sh-eyebrow">{t("home.collections")}</p>
          <h2 className="sh-section-title">{t("shop.shopByCollection")}</h2>
        </div>
        <div className="cc-arrows">
          <button className="cc-arrow cc-arrow-prev" aria-label={t("shop.prev")} onClick={() => scroll(-1)}>
            <ChevronIcon />
          </button>
          <button className="cc-arrow cc-arrow-next" aria-label={t("shop.next")} onClick={() => scroll(1)}>
            <ChevronIcon />
          </button>
        </div>
      </div>

      <div className="cc-track" ref={track}>
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} href={`/shop/products?collection=${c.slug}`} className="cc-card">
            <div className="cc-img" style={{ backgroundImage: `url(${c.image})` }} />
            <div className="cc-text">
              <p className="cc-name">{collection(c.slug)}</p>
              <p className="cc-tagline">{tagline(c.slug)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}