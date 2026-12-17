"use client";

import { WishlistProvider } from "./WishlistProvider";
import { LanguageProvider, ShopRoot } from "./LanguageProvider";
import { shopFonts } from "./fonts";
import HomePage from "@/components/home/HomePage";
import "@/app/shop/shop.css";

// Shown at the end of the 3D entry on the homepage.
// It covers the screen and scrolls like a normal page.

// Experience.tsx still passes the old props (like a function with an "id"),
// so they're accepted here even though this page doesn't use them.
// eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
export default function Shop(_props: Record<string, any>) {
  return (
    <LanguageProvider>
      <WishlistProvider>
        <ShopRoot className={`home-overlay ${shopFonts}`}>
          <HomePage />
        </ShopRoot>
      </WishlistProvider>
    </LanguageProvider>
  );
}