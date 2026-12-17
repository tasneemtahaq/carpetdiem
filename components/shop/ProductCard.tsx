"use client";

import Link from "next/link";
import type { Product } from "@/lib/shop-data";
import type { TKey } from "@/lib/i18n";
import { useWishlist } from "./WishlistProvider";
import { useLanguage } from "./LanguageProvider";
import { HeartIcon, StarIcon } from "./Icons";

const BADGE: Record<Product["availability"], TKey | null> = {
  "in-stock": null,
  "made-to-order": "card.madeToOrder",
  "sold-out": "card.soldOut",
};

export default function ProductCard({ product }: { product: Product }) {
  const { has, toggle } = useWishlist();
  const { t, price, collection, product: productName } = useLanguage();
  const saved = has(product.id);
  const badgeKey = BADGE[product.availability] ?? (product.isNew ? "card.new" : null);
  const name = productName(product.slug, product.name);

  return (
    <article className={`pc ${product.availability === "sold-out" ? "is-sold-out" : ""}`}>
      <div className="pc-media">
        <Link href={`/shop/${product.slug}`} aria-label={name}>
          {/* main photo, then the second photo fades in on hover */}
          <div className="pc-img" style={{ backgroundImage: `url(${product.images[0]})` }} />
          <div className="pc-img pc-img-hover" style={{ backgroundImage: `url(${product.images[1]})` }} />
        </Link>

        {badgeKey && <span className="pc-badge">{t(badgeKey)}</span>}

        <button
          className={`pc-heart ${saved ? "is-saved" : ""}`}
          aria-label={`${saved ? t("card.unsave") : t("card.save")}: ${name}`}
          aria-pressed={saved}
          onClick={() => toggle(product.id)}
        >
          <HeartIcon size={18} filled={saved} />
        </button>
      </div>

      <div className="pc-info">
        <p className="pc-collection">{collection(product.collection)}</p>
        <h3 className="pc-name">
          <Link href={`/shop/${product.slug}`}>{name}</Link>
        </h3>
        <p className="pc-price">
          {t("card.from")} {price(product.priceFrom)}
        </p>
        <div className="pc-rating" aria-label={`${product.rating} / 5 (${product.reviews})`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} size={12} filled={i <= Math.round(product.rating)} />
          ))}
          <span>({product.reviews})</span>
        </div>
      </div>
    </article>
  );
}