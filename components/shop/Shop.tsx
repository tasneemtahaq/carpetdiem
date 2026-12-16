"use client";

import { Cormorant_Garamond, Jost } from "next/font/google";
import { WishlistProvider } from "./WishlistProvider";
import HomePage from "@/components/home/HomePage";
import "@/app/shop/shop.css";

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

// Shown at the end of the 3D entry on the homepage.
// It covers the screen and scrolls like a normal page:
// hero → collections → products → about → gifting → bespoke → footer.

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Shop(_props: Record<string, unknown>) {
  return (
    <WishlistProvider>
      <div className={`shop-root home-overlay ${serif.variable} ${sans.variable}`}>
        <HomePage />
      </div>
    </WishlistProvider>
  );
}