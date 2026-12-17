import type { Metadata } from "next";
import { WishlistProvider } from "@/components/shop/WishlistProvider";
import { LanguageProvider, ShopRoot } from "@/components/shop/LanguageProvider";
import { shopFonts } from "@/components/shop/fonts";
import ShopHeader from "@/components/shop/ShopHeader";
import ShopFooter from "@/components/shop/ShopFooter";
import "./shop.css";

export const metadata: Metadata = {
  title: { default: "Shop | Carpet Diem", template: "%s | Carpet Diem" },
  description: "Handcrafted carpet artworks by Carpet Diem.",
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <WishlistProvider>
        <ShopRoot className={shopFonts}>
          <ShopHeader />
          <main>{children}</main>
          <ShopFooter />
        </ShopRoot>
      </WishlistProvider>
    </LanguageProvider>
  );
}