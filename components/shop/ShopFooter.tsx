"use client";

import Link from "next/link";
import { useState } from "react";
import { COLLECTIONS, WHATSAPP_NUMBER } from "@/lib/shop-data";
import { useLanguage } from "./LanguageProvider";
import { WhatsAppIcon } from "./Icons";

export default function ShopFooter() {
  const { t, collection } = useLanguage();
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
            <p className="sf-tagline">{t("footer.tagline")}</p>
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">{t("nav.shop")}</p>
            <Link href="/shop/products">{t("nav.allArtworks")}</Link>
            <Link href="/shop/products?sort=newest">{t("nav.newArrivals")}</Link>
            <Link href="/shop/gifting">{t("nav.gifting")}</Link>
            {COLLECTIONS.slice(0, 3).map((c) => (
              <Link key={c.slug} href={`/shop/products?collection=${c.slug}`}>
                {collection(c.slug)}
              </Link>
            ))}
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">{t("footer.services")}</p>
            <Link href="/bespoke">{t("footer.bespokeArtwork")}</Link>
            <Link href="/contact">{t("footer.appointment")}</Link>
            <Link href="/about">{t("footer.aboutUs")}</Link>
            <Link href="/faq">{t("footer.faqs")}</Link>
            <Link href="/contact">{t("nav.contact")}</Link>
          </div>

          <div className="sf-col">
            <p className="sh-eyebrow">{t("footer.policies")}</p>
            <Link href="/policies/shipping">{t("footer.shipping")}</Link>
            <Link href="/policies/returns">{t("footer.returns")}</Link>
            <Link href="/policies/privacy">{t("footer.privacy")}</Link>
            <Link href="/policies/terms">{t("footer.terms")}</Link>
          </div>

          <div className="sf-col sf-news">
            <p className="sh-eyebrow">{t("footer.stayInTouch")}</p>
            <p className="sf-small">{t("footer.newsText")}</p>
            {joined ? (
              <p className="sf-small sf-thanks">{t("footer.thanks")}</p>
            ) : (
              <form onSubmit={subscribe} className="sf-form">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("footer.email")}
                  aria-label={t("footer.email")}
                  dir="ltr"
                />
                <button type="submit">{t("footer.join")}</button>
              </form>
            )}
          </div>
        </div>

        <div className="sf-bottom">
          <p>{t("footer.rights")}</p>
          <div className="sf-social">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Pinterest">Pinterest</a>
            <a href="#" aria-label="TikTok">TikTok</a>
          </div>
          <p className="sf-pay">{t("footer.payments")}</p>
        </div>
      </footer>

      {/* floating WhatsApp button */}
      <a
        className="sf-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("footer.whatsapp")}
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}