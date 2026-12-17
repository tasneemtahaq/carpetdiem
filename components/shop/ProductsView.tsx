"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { COLLECTIONS, PRODUCTS } from "@/lib/shop-data";
import ProductBrowser from "./ProductBrowser";
import { useLanguage } from "./LanguageProvider";

export default function ProductsView() {
  const params = useSearchParams();
  const { t, lang, collection: colName, tagline, occasion: occName } = useLanguage();

  // Works out the page title from the link that was clicked
  // e.g. /shop/products?collection=heritage → "Heritage"
  const head = (() => {
    const collection = params.get("collection");
    const occasion = params.get("occasion");
    const q = params.get("q");

    if (params.get("wishlist") === "1") return { eyebrow: t("pl.saved"), title: t("pl.yourWishlist"), text: "" };
    if (q) return { eyebrow: t("pl.search"), title: `${t("pl.resultsFor")} “${q}”`, text: "" };
    if (collection && !collection.includes(","))
      return { eyebrow: t("pl.collection"), title: colName(collection), text: tagline(collection) };
    if (occasion && !occasion.includes(","))
      return {
        eyebrow: t("pl.gifting"),
        title: lang === "ar" ? `${t("pl.gifts")} ${occName(occasion)}` : `${occName(occasion)} ${t("pl.gifts")}`,
        text: t("pl.giftsText"),
      };
    if (params.get("availability") === "made-to-order")
      return { eyebrow: t("pl.shop"), title: t("pl.madeToOrder"), text: t("pl.madeToOrderText") };
    if (params.get("sort") === "newest") return { eyebrow: t("pl.shop"), title: t("pl.newArrivals"), text: t("pl.newArrivalsText") };
    if (params.get("sort") === "rating") return { eyebrow: t("pl.shop"), title: t("pl.bestRated"), text: t("pl.bestRatedText") };
    return { eyebrow: t("pl.shop"), title: t("pl.allArtworks"), text: t("pl.allArtworksText") };
  })();

  return (
    <>
      {/* ---------- Breadcrumb + title ---------- */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">{t("pl.home")}</Link>
        <span>/</span>
        <Link href="/shop/products">{t("pl.shop")}</Link>
        <span>/</span>
        <span aria-current="page">{head.title}</span>
      </nav>

      <header className="pl-head">
        <p className="sh-eyebrow">{head.eyebrow}</p>
        <h1 className="pl-title">{head.title}</h1>
        {head.text && <p className="pl-text">{head.text}</p>}

        {/* quick links to every collection */}
        <div className="pl-chips">
          <Link href="/shop/products" className={`pl-chip ${params.toString() === "" ? "is-active" : ""}`}>
            {t("pl.all")}
          </Link>
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              href={`/shop/products?collection=${c.slug}`}
              className={`pl-chip ${params.get("collection") === c.slug ? "is-active" : ""}`}
            >
              {colName(c.slug)}
            </Link>
          ))}
        </div>
      </header>

      {/* ---------- Products with search, filters and sort ---------- */}
      <ProductBrowser products={PRODUCTS} heading="" showOccasion id="products" />
    </>
  );
}