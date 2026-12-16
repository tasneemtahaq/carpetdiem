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
// It covers the screen and scrolls like a normal page.

// Experience.tsx still passes the old props (like a function with an "id"),
// so they're accepted here even though this page doesn't use them.
// eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
export default function Shop(_props: Record<string, any>) {
  return (
    <WishlistProvider>
      <div className={`shop-root home-overlay ${serif.variable} ${sans.variable}`}>
        <HomePage />
      </div>
    </WishlistProvider>
  );
}