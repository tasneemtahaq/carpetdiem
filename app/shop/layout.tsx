import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { WishlistProvider } from "@/components/shop/WishlistProvider";
import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import "./shop.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--sh-serif",
});
const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--sh-sans",
});

export const metadata: Metadata = {
  title: { default: "Shop | Carpet Diem", template: "%s | Carpet Diem" },
  description: "Handcrafted carpet artworks by Carpet Diem.",
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <WishlistProvider>
      <div className={`shop-root ${serif.variable} ${sans.variable}`}>
        <ShopHeader />
        <main>{children}</main>
        <ShopFooter />
      </div>
    </WishlistProvider>
  );
}