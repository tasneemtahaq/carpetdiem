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
import ProductCard from "./ProductCard";
import { useWishlist } from "./WishlistProvider";
import { CloseIcon, FilterIcon, SearchIcon } from "./Icons";

type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Best rated" },
];

const AVAILABILITY: { value: Availability; label: string }[] = [
  { value: "in-stock", label: "In stock" },
  { value: "made-to-order", label: "Made to order" },
  { value: "sold-out", label: "Sold out" },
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
  heading = "All Artworks",
  showOccasion = false,
  id,
  params,
}: Props & { params: URLSearchParams }) {
  const wishlist = useWishlist();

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
        if (!`${p.name} ${collection}`.toLowerCase().includes(q)) return false;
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
      label: COLLECTIONS.find((x) => x.slug === c)?.name ?? c,
      clear: () => setCollections(collections.filter((x) => x !== c)),
    })),
    ...prices.map((p) => ({
      label: PRICE_RANGES.find((x) => x.id === p)?.label ?? p,
      clear: () => setPrices(prices.filter((x) => x !== p)),
    })),
    ...sizes.map((s) => ({ label: s, clear: () => setSizes(sizes.filter((x) => x !== s)) })),
    ...availability.map((a) => ({
      label: AVAILABILITY.find((x) => x.value === a)?.label ?? a,
      clear: () => setAvailability(availability.filter((x) => x !== a)),
    })),
    ...occasions.map((o) => ({
      label: OCCASIONS.find((x) => x.slug === o)?.name ?? o,
      clear: () => setOccasions(occasions.filter((x) => x !== o)),
    })),
    ...(frame !== "any" ? [{ label: frame === "framed" ? "Framed" : "Unframed", clear: () => setFrame("any") }] : []),
    ...(wishlistOnly ? [{ label: "My wishlist", clear: () => setWishlistOnly(false) }] : []),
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
      <FilterGroup title="Collection">
        {COLLECTIONS.map((c) => (
          <Check key={c.slug} label={c.name} checked={collections.includes(c.slug)} onChange={() => toggleIn(collections, setCollections, c.slug)} />
        ))}
      </FilterGroup>

      {showOccasion && (
        <FilterGroup title="Occasion">
          {OCCASIONS.map((o) => (
            <Check key={o.slug} label={o.name} checked={occasions.includes(o.slug)} onChange={() => toggleIn(occasions, setOccasions, o.slug)} />
          ))}
        </FilterGroup>
      )}

      <FilterGroup title="Price">
        {PRICE_RANGES.map((r) => (
          <Check key={r.id} label={r.label} checked={prices.includes(r.id)} onChange={() => toggleIn(prices, setPrices, r.id)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        {SIZES.map((s) => (
          <Check key={s} label={s} checked={sizes.includes(s)} onChange={() => toggleIn(sizes, setSizes, s)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Availability">
        {AVAILABILITY.map((a) => (
          <Check key={a.value} label={a.label} checked={availability.includes(a.value)} onChange={() => toggleIn(availability, setAvailability, a.value)} />
        ))}
      </FilterGroup>

      <FilterGroup title="Frame">
        {(["any", "framed", "unframed"] as const).map((f) => (
          <label key={f} className="pb-check">
            <input type="radio" name={`frame-${id ?? "shop"}-${where}`} checked={frame === f} onChange={() => setFrame(f)} />
            <span>{f === "any" ? "Any" : f === "framed" ? "Framed" : "Unframed"}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Wishlist">
        <Check label={`Show my wishlist (${wishlist.ids.length})`} checked={wishlistOnly} onChange={() => setWishlistOnly((v) => !v)} />
      </FilterGroup>
    </div>
  );

  return (
    <section className="pb" id={id}>
      <div className="pb-head">
        <h2 className="sh-section-title">{heading}</h2>
        <div className="pb-search">
          <SearchIcon size={18} />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search by name or collection"
            aria-label="Search products"
          />
        </div>
      </div>

      <div className="pb-toolbar">
        <button className="pb-filter-btn" onClick={() => setDrawerOpen(true)}>
          <FilterIcon size={18} /> Filters {chips.length > 0 && `(${chips.length})`}
        </button>
        <p className="pb-count">
          {results.length} {results.length === 1 ? "artwork" : "artworks"}
        </p>
        <label className="pb-sort">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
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
            Clear all
          </button>
        </div>
      )}

      <div className="pb-layout">
        <aside className="pb-sidebar" aria-label="Filters">
          {renderFilters("side")}
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="pb-empty">
              <p className="pb-empty-title">No artworks match these filters.</p>
              <button className="sh-btn sh-btn-outline" onClick={clearAll}>
                Clear filters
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
                    Load more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <div className={`sh-drawer-backdrop ${drawerOpen ? "is-open" : ""}`} onClick={() => setDrawerOpen(false)} />
      <aside className={`sh-drawer sh-drawer-right ${drawerOpen ? "is-open" : ""}`} aria-label="Filters" aria-hidden={!drawerOpen}>
        <div className="sh-drawer-head">
          <span className="sh-eyebrow">Filters</span>
          <button className="sh-icon-btn" aria-label="Close filters" onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        {renderFilters("drawer")}
        <div className="pb-drawer-actions">
          <button className="sh-btn sh-btn-outline" onClick={clearAll}>
            Clear
          </button>
          <button className="sh-btn" onClick={() => setDrawerOpen(false)}>
            Show {results.length}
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