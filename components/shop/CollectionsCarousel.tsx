"use client";

import Link from "next/link";
import { useRef } from "react";
import { COLLECTIONS } from "@/lib/shop-data";
import { ChevronIcon } from "./Icons";

export default function CollectionsCarousel() {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="cc">
      <div className="cc-head">
        <div>
          <p className="sh-eyebrow">Collections</p>
          <h2 className="sh-section-title">Shop by collection</h2>
        </div>
        <div className="cc-arrows">
          <button className="cc-arrow cc-arrow-prev" aria-label="Previous collections" onClick={() => scroll(-1)}>
            <ChevronIcon />
          </button>
          <button className="cc-arrow" aria-label="Next collections" onClick={() => scroll(1)}>
            <ChevronIcon />
          </button>
        </div>
      </div>

      <div className="cc-track" ref={track}>
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} href={`/shop?collection=${c.slug}#all`} className="cc-card">
            <div className="cc-img" style={{ backgroundImage: `url(${c.image})` }} />
            <div className="cc-text">
              <p className="cc-name">{c.name}</p>
              <p className="cc-tagline">{c.tagline}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}