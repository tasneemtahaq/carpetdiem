import { Suspense } from "react";
import ProductsView from "@/components/shop/ProductsView";

export const metadata = {
  title: "Artworks",
  description: "Browse all Carpet Diem artworks by collection, size, price and occasion.",
};

// The products page: every link in the Shop menu opens this page with a filter,
// e.g. /shop/products?collection=heritage or /shop/products?sort=newest
export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="pb pb-loading">Loading artworks…</div>}>
      <ProductsView />
    </Suspense>
  );
}