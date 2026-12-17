"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  COLLECTIONS,
  OCCASIONS,
  PRICE_RANGES,
  type Availability,
  type Product,
  type Size,
} from "@/lib/shop-data";
import type { TKey } from "@/lib/i18n";
import ProductCard from "./ProductCard";
import { useWishlist } from "./WishlistProvider";
import { useLanguage } from "./LanguageProvider";
import { CloseIcon, FilterIcon, SearchIcon } from "./Icons";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

const SORTS: { value: SortKey; label: TKey }[] = [
  { value: "featured", label: "pb.sort.featured" },
  { value: "newest", label: "pb.sort.newest" },
  { value: "price-asc", label: "pb.sort.priceAsc" },
  { value: "price-desc", label: "pb.sort.priceDesc" },
  { value: "rating", label: "pb.sort.rating" },
];

const AVAILABILITY: { value: Availability; label: TKey }[] = [
  { value: "in-stock", label: "pb.inStock" },
  { value: "made-to-order", label: "pb.madeToOrder" },
  { value: "sold-out", label: "pb.soldOut" },
];

const SIZES: Size[] = ["Small", "Medium", "Large"];
const PAGE_SIZE = 8;

type Props = {
  products: Product[];
  heading?: string;
  /** show the "Occasion" filter (used on the Gifting page) */
  showOccasion?: boolean;
  /** id for the section, so other links can scroll to it */
  id?: string;
};

// Re-creates the browser whenever the URL changes (e.g. ?collection=heritage),
// so the filters always start from what the link asked for.
export default function ProductBrowser(props: Props) {
  const params = useSearchParams();
  return <Browser key={params.toString()} params={params} {...props} />;
}

function listParam(params: URLSearchParams, name: string) {
  const v = params.get(name);
  return v ? v.split(",") : [];
}

function Browser({
  products,
  heading,
  showOccasion = false,
  id,
  params,
}: Props & { params: URLSearchParams }) {
  const wishlist = useWishlist();
  const { t, collection: colName, occasion: occName, priceRange, product: productName } = useLanguage();

  // ---------- filter state (starts from the URL) ----------
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [collections, setCollections] = useState<string[]>(listParam(params, "collection"));
  const [prices, setPrices] = useState<string[]>(listParam(params, "budget"));
  const [sizes, setSizes] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>(listParam(params, "availability"));
  const [occasions, setOccasions] = useState<string[]>(listParam(params, "occasion"));
  const [frame, setFrame] = useState<"any" | "framed" | "unframed">("any");
  const [wishlistOnly, setWishlistOnly] = useState(params.get("wishlist") === "1");
  const [sort, setSort] = useState<SortKey>((params.get("sort") as SortKey) || "featured");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleIn = (list: string[], set: (v: string[]) => void, value: string) => {
    set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
    setVisible(PAGE_SIZE);
  };

  // ---------- apply filters + sort ----------
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q) {
        const collection = COLLECTIONS.find((c) => c.slug === p.collection)?.name ?? "";
        const words = `${p.name} ${collection} ${productName(p.slug, p.name)} ${colName(p.collection)}`;
        if (!words.toLowerCase().includes(q)) return false;
      }
      if (collections.length && !collections.includes(p.collection)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (availability.length && !availability.includes(p.availability)) return false;
      if (occasions.length && !(p.occasions ?? []).some((o) => occasions.includes(o))) return false;
      if (frame === "framed" && !p.framed) return false;
      if (frame === "unframed" && p.framed) return false;
      if (wishlistOnly && !wishlist.has(p.id)) return false;
      if (prices.length) {
        const inRange = PRICE_RANGES.filter((r) => prices.includes(r.id)).some(
          (r) => p.priceFrom >= r.min && p.priceFrom <= r.max
        );
        if (!inRange) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sort) {
      case "newest":
        sorted.sort((a, b) => b.addedOn.localeCompare(a.addedOn));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.priceFrom - b.priceFrom);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.priceFrom - a.priceFrom);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
    }
    return sorted;
  }, [products, query, collections, sizes, availability, occasions, frame, wishlistOnly, prices, sort, wishlist]);

  // ---------- active filter chips ----------
  const chips: { label: string; clear: () => void }[] = [
    ...collections.map((c) => ({
      label: colName(c),
      clear: () => setCollections(collections.filter((x) => x !== c)),
    })),
    ...prices.map((p) => ({
      label: priceRange(p),
      clear: () => setPrices(prices.filter((x) => x !== p)),
    })),
    ...sizes.map((s) => ({ label: t(`size.${s}` as TKey), clear: () => setSizes(sizes.filter((x) => x !== s)) })),
    ...availability.map((a) => ({
      label: t(AVAILABILITY.find((x) => x.value === a)?.label ?? "pb.inStock"),
      clear: () => setAvailability(availability.filter((x) => x !== a)),
    })),
    ...occasions.map((o) => ({
      label: occName(o),
      clear: () => setOccasions(occasions.filter((x) => x !== o)),
    })),
    ...(frame !== "any" ? [{ label: t(frame === "framed" ? "pb.framed" : "pb.unframed"), clear: () => setFrame("any") }] : []),
    ...(wishlistOnly ? [{ label: t("pb.myWishlist"), clear: () => setWishlistOnly(false) }] : []),
  ];

  const clearAll = () => {
    setCollections([]);
    setPrices([]);
    setSizes([]);
    setAvailability([]);
    setOccasions([]);
    setFrame("any");
    setWishlistOnly(false);
    setQuery("");
  };

  // ---------- the filter panel (sidebar on desktop, drawer on mobile) ----------
  const renderFilters = (where: "side" | "drawer") => (
    <div className="pb-filters">
      <FilterGroup title={t("pb.collection")}>
        {COLLECTIONS.map((c) => (
          <Check key={c.slug} label={colName(c.slug)} checked={collections.includes(c.slug)} onChange={() => toggleIn(collections, setCollections, c.slug)} />
        ))}
      </FilterGroup>

      {showOccasion && (
        <FilterGroup title={t("pb.occasion")}>
          {OCCASIONS.map((o) => (
            <Check key={o.slug} label={occName(o.slug)} checked={occasions.includes(o.slug)} onChange={() => toggleIn(occasions, setOccasions, o.slug)} />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title={t("pb.price")}>
        {PRICE_RANGES.map((r) => (
          <Check key={r.id} label={priceRange(r.id)} checked={prices.includes(r.id)} onChange={() => toggleIn(prices, setPrices, r.id)} />
        ))}
      </FilterGroup>

      <FilterGroup title={t("pb.size")}>
        {SIZES.map((s) => (
          <Check key={s} label={t(`size.${s}` as TKey)} checked={sizes.includes(s)} onChange={() => toggleIn(sizes, setSizes, s)} />
        ))}
      </FilterGroup>

      <FilterGroup title={t("pb.availability")}>
        {AVAILABILITY.map((a) => (
          <Check key={a.value} label={t(a.label)} checked={availability.includes(a.value)} onChange={() => toggleIn(availability, setAvailability, a.value)} />
        ))}
      </FilterGroup>

      <FilterGroup title={t("pb.frame")}>
        {(["any", "framed", "unframed"] as const).map((f) => (
          <label key={f} className="pb-check">
            <input type="radio" name={`frame-${id ?? "shop"}-${where}`} checked={frame === f} onChange={() => setFrame(f)} />
            <span>{t(f === "any" ? "pb.any" : f === "framed" ? "pb.framed" : "pb.unframed")}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title={t("pb.wishlist")}>
        <Check label={`${t("pb.showWishlist")} (${wishlist.ids.length})`} checked={wishlistOnly} onChange={() => setWishlistOnly((v) => !v)} />
      </FilterGroup>
    </div>
  );

  return (
    <section className="pb" id={id}>
      <div className="pb-head">
        <h2 className="sh-section-title">{heading ?? t("pb.allArtworks")}</h2>
        <div className="pb-search">
          <SearchIcon size={18} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder={t("pb.searchPlaceholder")}
            aria-label={t("pb.searchPlaceholder")}
          />
        </div>
      </div>

      <div className="pb-toolbar">
        <button className="pb-filter-btn" onClick={() => setDrawerOpen(true)}>
          <FilterIcon size={18} /> {t("pb.filters")} {chips.length > 0 && `(${chips.length})`}
        </button>
        <p className="pb-count">
          {results.length} {t(results.length === 1 ? "pb.artwork" : "pb.artworks")}
        </p>
        <label className="pb-sort">
          <span>{t("pb.sortBy")}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {t(s.label)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {chips.length > 0 && (
        <div className="pb-chips">
          {chips.map((c) => (
            <button key={c.label} className="pb-chip" onClick={c.clear}>
              {c.label} <CloseIcon size={12} />
            </button>
          ))}
          <button className="pb-clear" onClick={clearAll}>
            {t("pb.clearAll")}
          </button>
        </div>
      )}

      <div className="pb-layout">
        <aside className="pb-sidebar" aria-label={t("pb.filters")}>
          {renderFilters("side")}
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="pb-empty">
              <p className="pb-empty-title">{t("pb.noMatch")}</p>
              <button className="sh-btn sh-btn-outline" onClick={clearAll}>
                {t("pb.clearFilters")}
              </button>
            </div>
          ) : (
            <>
              <div className="pb-grid">
                {results.slice(0, visible).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {visible < results.length && (
                <div className="pb-more">
                  <button className="sh-btn sh-btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    {t("pb.loadMore")}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <div className={`sh-drawer-backdrop ${drawerOpen ? "is-open" : ""}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`sh-drawer sh-drawer-right ${drawerOpen ? "is-open" : ""}`} aria-label={t("pb.filters")} aria-hidden={!drawerOpen}>
        <div className="sh-drawer-head">
          <span className="sh-eyebrow">{t("pb.filters")}</span>
          <button className="sh-icon-btn" aria-label={t("pb.filters")} onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        {renderFilters("drawer")}
        <div className="pb-drawer-actions">
          <button className="sh-btn sh-btn-outline" onClick={clearAll}>
            {t("pb.clear")}
          </button>
          <button className="sh-btn" onClick={() => setDrawerOpen(false)}>
            {t("pb.show")} {results.length}
          </button>
        </div>
      </aside>
    </section>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="pb-group" open>
      <summary>{title}</summary>
      <div className="pb-group-body">{children}</div>
    </details>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="pb-check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}