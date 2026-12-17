"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, OCCASIONS } from "@/lib/shop-data";
import type { TKey } from "@/lib/i18n";
import { useWishlist } from "./WishlistProvider";
import { LanguageSwitch, useLanguage } from "./LanguageProvider";
import { BagIcon, ChevronIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";

// ⚠️ The logo file is in public/images/logo.png — keep the "/" at the start
const LOGO_SRC = "/images/logo.png";

// every link here opens the products page (/shop/products) with the right filter
const PRODUCTS_PAGE = "/shop/products";

const SHOP_LINKS: { label: TKey; href: string }[] = [
  { label: "nav.allArtworks", href: PRODUCTS_PAGE },
  { label: "nav.newArrivals", href: `${PRODUCTS_PAGE}?sort=newest` },
  { label: "nav.bestRated", href: `${PRODUCTS_PAGE}?sort=rating` },
  { label: "nav.madeToOrder", href: `${PRODUCTS_PAGE}?availability=made-to-order` },
  { label: "nav.gifting", href: "/shop/gifting" },
];

export default function ShopHeader() {
  const router = useRouter();
  const { ids } = useWishlist();
  const { t, collection, occasion } = useLanguage();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close everything with the Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // stop the page scrolling behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(query.trim() ? `${PRODUCTS_PAGE}?q=${encodeURIComponent(query.trim())}` : PRODUCTS_PAGE);
  };

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  const shopLinks = SHOP_LINKS.map((l) => ({ label: t(l.label), href: l.href }));
  const collectionLinks = COLLECTIONS.map((c) => ({ label: collection(c.slug), href: `${PRODUCTS_PAGE}?collection=${c.slug}` }));
  const occasionLinks = OCCASIONS.map((o) => ({ label: occasion(o.slug), href: `${PRODUCTS_PAGE}?occasion=${o.slug}` }));

  return (
    <header className={`sh-header ${scrolled ? "is-scrolled" : ""}`}>
      {/* ---------- Main bar ---------- */}
      <div className="sh-bar">
        <div className="sh-bar-left">
          <button className="sh-icon-btn sh-only-mobile" aria-label={t("a11y.openMenu")} onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </button>

          <nav className="sh-nav" aria-label="Main">
            <div
              className="sh-nav-item"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button className="sh-nav-link" aria-expanded={megaOpen} onClick={() => setMegaOpen((v) => !v)}>
                {t("nav.shop")}
              </button>

              {/* ---------- Mega menu ---------- */}
              <div className={`sh-mega ${megaOpen ? "is-open" : ""}`}>
                <div className="sh-mega-inner">
                  <MegaColumn title={t("nav.shop")} links={shopLinks} onNavigate={closeAll} />
                  <MegaColumn title={t("nav.collections")} links={collectionLinks} onNavigate={closeAll} />
                  <MegaColumn title={t("nav.gifting")} links={occasionLinks} onNavigate={closeAll} />
                </div>
              </div>
            </div>

            <Link href="/bespoke" className="sh-nav-link">{t("nav.bespoke")}</Link>
            <Link href="/about" className="sh-nav-link">{t("nav.about")}</Link>
            <Link href="/contact" className="sh-nav-link">{t("nav.contact")}</Link>
          </nav>
        </div>

        <Link href="/" className="sh-logo" aria-label="Carpet Diem home">
          <Logo />
        </Link>

        <div className="sh-bar-right">
          <LanguageSwitch className="sh-hide-mobile" />
          <button className="sh-icon-btn" aria-label={t("a11y.search")} onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </button>
          {/* account and cart pages come with the backend */}
          <Link href="/account" className="sh-icon-btn sh-hide-mobile" aria-label={t("a11y.account")}>
            <UserIcon />
          </Link>
          <Link href={`${PRODUCTS_PAGE}?wishlist=1`} className="sh-icon-btn" aria-label={`${t("a11y.wishlist")} (${ids.length})`}>
            <HeartIcon />
            {ids.length > 0 && <span className="sh-count">{ids.length}</span>}
          </Link>
          <Link href="/cart" className="sh-icon-btn" aria-label={t("a11y.cart")}>
            <BagIcon />
          </Link>
        </div>
      </div>

      {/* ---------- Search overlay ---------- */}
      <div className={`sh-search ${searchOpen ? "is-open" : ""}`} role="dialog" aria-label={t("a11y.search")}>
        <form onSubmit={submitSearch} className="sh-search-form">
          <SearchIcon size={22} />
          <input
            ref={searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search.placeholder")}
            aria-label={t("a11y.search")}
          />
          <button type="button" className="sh-icon-btn" aria-label={t("a11y.closeSearch")} onClick={() => setSearchOpen(false)}>
            <CloseIcon />
          </button>
        </form>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <div className={`sh-drawer-backdrop ${mobileOpen ? "is-open" : ""}`} onClick={() => setMobileOpen(false)} />
      <aside className={`sh-drawer ${mobileOpen ? "is-open" : ""}`} aria-label="Menu" aria-hidden={!mobileOpen}>
        <div className="sh-drawer-head">
          <span className="sh-logo sh-logo-small">
            <Logo />
          </span>
          <button className="sh-icon-btn" aria-label={t("a11y.closeMenu")} onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <MobileGroup title={t("nav.shop")} links={shopLinks} onNavigate={closeAll} />
        <MobileGroup title={t("nav.collections")} links={collectionLinks} onNavigate={closeAll} />
        <MobileGroup title={t("nav.gifting")} links={occasionLinks} onNavigate={closeAll} />
        <Link href="/bespoke" className="sh-drawer-link" onClick={closeAll}>{t("nav.bespoke")}</Link>
        <Link href="/about" className="sh-drawer-link" onClick={closeAll}>{t("nav.about")}</Link>
        <Link href="/contact" className="sh-drawer-link" onClick={closeAll}>{t("nav.contact")}</Link>
        <Link href="/account" className="sh-drawer-link" onClick={closeAll}>{t("nav.account")}</Link>
        <div className="sh-drawer-lang">
          <LanguageSwitch />
        </div>
      </aside>
    </header>
  );
}

// shows the logo picture; if the file can't be found, shows the name in letters instead
function Logo() {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="sh-logo-text">CARPET DIEM</span>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_SRC}
      alt="Carpet Diem"
      className="sh-logo-img"
      onError={() => setFailed(true)}
      style={{
        display: "block",
        height: "clamp(34px, 4vw, 48px)", // ← 34px on phones, up to 48px on computers
        width: "auto",
        maxWidth: "clamp(110px, 14vw, 200px)",
        objectFit: "contain",
      }}
    />
  );
}

type NavLink = { label: string; href: string };

function MegaColumn({ title, links, onNavigate }: { title: string; links: NavLink[]; onNavigate: () => void }) {
  return (
    <div className="sh-mega-col">
      <p className="sh-eyebrow">{title}</p>
      {links.map((l) => (
        <Link key={l.href} href={l.href} onClick={onNavigate}>
          {l.label}
        </Link>
      ))}
    </div>
  );
}

function MobileGroup({ title, links, onNavigate }: { title: string; links: NavLink[]; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="sh-drawer-group">
      <button className="sh-drawer-link" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {title}
        <ChevronIcon size={16} className={`sh-chevron ${open ? "is-open" : ""}`} />
      </button>
      {open && (
        <div className="sh-drawer-sub">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={onNavigate}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}