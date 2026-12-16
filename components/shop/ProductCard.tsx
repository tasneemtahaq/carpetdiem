"use client";

import Link from "next/link";
import { collectionName, formatAED, type Product } from "@/lib/shop-data";
import { useWishlist } from "./WishlistProvider";
import { HeartIcon, StarIcon } from "./Icons";

const BADGE: Record<Product["availability"], string | null> = {
  "in-stock": null,
  "made-to-order": "Made to order",
  "sold-out": "Sold out",
};

export default function ProductCard({ product }: { product: Product }) {
  const { has, toggle } = useWishlist();
  const saved = has(product.id);
  const badge = BADGE[product.availability] ?? (product.isNew ? "New" : null);

  return (
    <article className={`pc ${product.availability === "sold-out" ? "is-sold-out" : ""}`}>
      <div className="pc-media">
        <Link href={`/shop/${product.slug}`} aria-label={product.name}>
          {/* main photo, then the second photo fades in on hover */}
          <div className="pc-img" style={{ backgroundImage: `url(${product.images[0]})` }} />
          <div className="pc-img pc-img-hover" style={{ backgroundImage: `url(${product.images[1]})` }} />
        </Link>

        {badge && <span className="pc-badge">{badge}</span>}

        <button
          className={`pc-heart ${saved ? "is-saved" : ""}`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggle(product.id)}
        >
          <HeartIcon size={18} filled={saved} />
        </button>
      </div>

      <div className="pc-info">
        <p className="pc-collection">{collectionName(product.collection)}</p>
        <h3 className="pc-name">
          <Link href={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="pc-price">From {formatAED(product.priceFrom)}</p>
        <div className="pc-rating" aria-label={`Rated ${product.rating} out of 5, ${product.reviews} reviews`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} size={12} filled={i <= Math.round(product.rating)} />
          ))}
          <span>({product.reviews})</span>
        </div>
      </div>
    </article>
  );
}