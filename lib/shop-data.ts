// ============================================================
//  SAMPLE DATA — replace with Carpet Diem's real products later
//  (when the backend is ready, this file is swapped for real data)
// ============================================================

export type Availability = "in-stock" | "made-to-order" | "sold-out";
export type Size = "Small" | "Medium" | "Large";
export type Occasion = "housewarming" | "wedding" | "eid-ramadan" | "birthday" | "corporate";

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: string; // collection slug
  priceFrom: number; // AED
  sizes: Size[];
  framed: boolean;
  availability: Availability;
  rating: number; // 0–5
  reviews: number;
  isNew?: boolean;
  giftable?: boolean;
  occasions?: Occasion[];
  images: [string, string]; // [main photo, hover photo]
  addedOn: string; // for "Newest" sorting
};

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

// ---------- Collections (placeholder names — confirm with the client) ----------
export const COLLECTIONS: Collection[] = [
  { slug: "heritage", name: "Heritage", tagline: "Classic motifs, reimagined", image: "/images/shop/collections/heritage.jpg" },
  { slug: "modern-abstract", name: "Modern Abstract", tagline: "Bold form and texture", image: "/images/shop/collections/modern-abstract.jpg" },
  { slug: "botanical", name: "Botanical", tagline: "Inspired by nature", image: "/images/shop/collections/botanical.jpg" },
  { slug: "geometric", name: "Geometric", tagline: "Line, rhythm and balance", image: "/images/shop/collections/geometric.jpg" },
  { slug: "monochrome", name: "Monochrome", tagline: "Quiet, tonal pieces", image: "/images/shop/collections/monochrome.jpg" },
];

export const collectionName = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug)?.name ?? slug;

// ---------- Occasions for the Gifting page ----------
export const OCCASIONS: { slug: Occasion; name: string; image: string }[] = [
  { slug: "housewarming", name: "Housewarming", image: "/images/shop/gifting/housewarming.jpg" },
  { slug: "wedding", name: "Wedding", image: "/images/shop/gifting/wedding.jpg" },
  { slug: "eid-ramadan", name: "Eid & Ramadan", image: "/images/shop/gifting/eid-ramadan.jpg" },
  { slug: "birthday", name: "Birthday", image: "/images/shop/gifting/birthday.jpg" },
  { slug: "corporate", name: "Corporate", image: "/images/shop/gifting/corporate.jpg" },
];

// ---------- Price ranges (used by filters and gift budgets) ----------
export const PRICE_RANGES = [
  { id: "under-1000", label: "Under AED 1,000", min: 0, max: 999 },
  { id: "1000-2500", label: "AED 1,000 – 2,500", min: 1000, max: 2500 },
  { id: "2500-5000", label: "AED 2,500 – 5,000", min: 2501, max: 5000 },
  { id: "over-5000", label: "Above AED 5,000", min: 5001, max: Infinity },
];

// ---------- Gift services (CONFIRM with the client before going live) ----------
export const GIFT_SERVICES = [
  { title: "Gift wrapping", text: "Each piece can be wrapped by hand, ready to give." },
  { title: "Personal note", text: "Add a handwritten message to go with your gift." },
  { title: "Deliver to them", text: "Send your gift straight to the recipient's address." },
];

// ---------- Contact ----------
export const WHATSAPP_NUMBER = "971500000000"; // ← put the client's WhatsApp number (no + or spaces)

// ---------- Products (sample) ----------
const img = (n: number): [string, string] => [
  `/images/shop/products/p${n}-a.jpg`,
  `/images/shop/products/p${n}-b.jpg`,
];

export const PRODUCTS: Product[] = [
  { id: "1", slug: "amber-medallion", name: "Amber Medallion", collection: "heritage", priceFrom: 2450, sizes: ["Medium", "Large"], framed: true, availability: "in-stock", rating: 4.8, reviews: 24, giftable: true, occasions: ["housewarming", "wedding"], images: img(1), addedOn: "2026-10-02" },
  { id: "2", slug: "desert-bloom", name: "Desert Bloom", collection: "botanical", priceFrom: 1350, sizes: ["Small", "Medium"], framed: true, availability: "in-stock", rating: 4.9, reviews: 31, isNew: true, giftable: true, occasions: ["birthday", "housewarming", "eid-ramadan"], images: img(2), addedOn: "2026-12-01" },
  { id: "3", slug: "sandstone-lines", name: "Sandstone Lines", collection: "geometric", priceFrom: 890, sizes: ["Small"], framed: false, availability: "in-stock", rating: 4.6, reviews: 12, giftable: true, occasions: ["birthday", "corporate"], images: img(3), addedOn: "2026-09-14" },
  { id: "4", slug: "silent-dune", name: "Silent Dune", collection: "monochrome", priceFrom: 3200, sizes: ["Large"], framed: true, availability: "made-to-order", rating: 4.7, reviews: 9, images: img(4), addedOn: "2026-08-20" },
  { id: "5", slug: "rose-arabesque", name: "Rose Arabesque", collection: "heritage", priceFrom: 1850, sizes: ["Small", "Medium", "Large"], framed: true, availability: "in-stock", rating: 5, reviews: 18, isNew: true, giftable: true, occasions: ["wedding", "eid-ramadan"], images: img(5), addedOn: "2026-11-22" },
  { id: "6", slug: "golden-hour", name: "Golden Hour", collection: "modern-abstract", priceFrom: 5600, sizes: ["Large"], framed: false, availability: "made-to-order", rating: 4.9, reviews: 7, giftable: true, occasions: ["corporate", "housewarming"], images: img(6), addedOn: "2026-10-30" },
  { id: "7", slug: "olive-grove", name: "Olive Grove", collection: "botanical", priceFrom: 1150, sizes: ["Small", "Medium"], framed: true, availability: "sold-out", rating: 4.5, reviews: 15, images: img(7), addedOn: "2026-07-11" },
  { id: "8", slug: "ivory-tide", name: "Ivory Tide", collection: "monochrome", priceFrom: 950, sizes: ["Small"], framed: true, availability: "in-stock", rating: 4.4, reviews: 6, giftable: true, occasions: ["birthday", "eid-ramadan", "corporate"], images: img(8), addedOn: "2026-11-05" },
  { id: "9", slug: "nomad-weave", name: "Nomad Weave", collection: "geometric", priceFrom: 2750, sizes: ["Medium", "Large"], framed: false, availability: "in-stock", rating: 4.8, reviews: 21, images: img(9), addedOn: "2026-06-18" },
  { id: "10", slug: "terracotta-sun", name: "Terracotta Sun", collection: "modern-abstract", priceFrom: 1990, sizes: ["Medium"], framed: true, availability: "in-stock", rating: 4.6, reviews: 11, isNew: true, giftable: true, occasions: ["housewarming", "wedding", "corporate"], images: img(10), addedOn: "2026-12-08" },
  { id: "11", slug: "palace-garden", name: "Palace Garden", collection: "heritage", priceFrom: 7400, sizes: ["Large"], framed: true, availability: "made-to-order", rating: 5, reviews: 4, images: img(11), addedOn: "2026-09-01" },
  { id: "12", slug: "linen-whisper", name: "Linen Whisper", collection: "monochrome", priceFrom: 720, sizes: ["Small"], framed: false, availability: "in-stock", rating: 4.3, reviews: 10, giftable: true, occasions: ["birthday", "eid-ramadan"], images: img(12), addedOn: "2026-10-15" },
];

export const formatAED = (n: number) => `AED ${n.toLocaleString("en-AE")}`;