"use client";

import Link from "next/link";
import { useState } from "react";
import { COLLECTIONS, WHATSAPP_NUMBER } from "@/lib/shop-data";
import { WhatsAppIcon } from "./Icons";

export default function ShopFooter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  // the real newsletter sign-up is connected later with the backend
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setJoined(true);
  };

  return (
    <>
      <footer className="sf-footer">
        <div className="sf-top">
          <div className="sf-brand">
            <p className="sf-logo">CARPET DIEM</p>
            <p className="sf-tagline">Seize your space.</p>
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">Shop</p>
            <Link href="/shop">All Artworks</Link>
            <Link href="/shop?sort=newest">New Arrivals</Link>
            <Link href="/shop/gifting">Gifting</Link>
            {COLLECTIONS.slice(0, 3).map((c) => (
              <Link key={c.slug} href={`/shop?collection=${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">Services</p>
            <Link href="/bespoke">Bespoke Artwork</Link>
            <Link href="/contact">Book an Appointment</Link>
            <Link href="/about">About Us</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">Policies</p>
            <Link href="/policies/shipping">Shipping &amp; Delivery</Link>
            <Link href="/policies/returns">Returns</Link>
            <Link href="/policies/privacy">Privacy Policy</Link>
            <Link href="/policies/terms">Terms of Service</Link>
          </div>

          <div className="sf-col sf-news">
            <p className="sh-eyebrow">Stay in touch</p>
            <p className="sf-small">New collections and private previews, straight to your inbox.</p>
            {joined ? (
              <p className="sf-small sf-thanks">Thank you for joining.</p>
            ) : (
              <form onSubmit={subscribe} className="sf-form">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                />
                <button type="submit">Join</button>
              </form>
            )}
          </div>
        </div>

        <div className="sf-bottom">
          <p>© {new Date().getFullYear()} Carpet Diem. All rights reserved.</p>
          <div className="sf-social">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Pinterest">Pinterest</a>
            <a href="#" aria-label="TikTok">TikTok</a>
          </div>
          <p className="sf-pay">Visa · Mastercard · Amex · Apple Pay</p>
        </div>
      </footer>

      {/* floating WhatsApp button */}
      <a
        className="sf-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}