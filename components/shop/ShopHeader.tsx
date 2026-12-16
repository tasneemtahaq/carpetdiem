"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, OCCASIONS, WHATSAPP_NUMBER } from "@/lib/shop-data";
import { useWishlist } from "./WishlistProvider";
import { BagIcon, ChevronIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";

// ⚠️ Put the logo file in the "public" folder and write its name here
const LOGO_SRC = "images/logo.png";

const SHOP_LINKS = [
  { label: "All Artworks", href: "/shop" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Best Rated", href: "/shop?sort=rating" },
  { label: "Made to Order", href: "/shop?availability=made-to-order" },
  { label: "Gifting", href: "/shop/gifting" },
];

export default function ShopHeader() {
  const router = useRouter();
  const { ids } = useWishlist();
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
    router.push(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : "/shop");
  };

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className={`sh-header ${scrolled ? "is-scrolled" : ""}`}>
      {/* ---------- Thin top bar ---------- */}
      <div className="sh-topbar">
        <Link href="/contact">Book an appointment</Link>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
          WhatsApp us
        </a>
      </div>

      {/* ---------- Main bar ---------- */}
      <div className="sh-bar">
        <div className="sh-bar-left">
          <button className="sh-icon-btn sh-only-mobile" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </button>

          <nav className="sh-nav" aria-label="Main">
            <div
              className="sh-nav-item"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className="sh-nav-link"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
              >
                Shop
              </button>

              {/* ---------- Mega menu ---------- */}
              <div className={`sh-mega ${megaOpen ? "is-open" : ""}`}>
                <div className="sh-mega-inner">
                  <div className="sh-mega-col">
                    <p className="sh-eyebrow">Shop</p>
                    {SHOP_LINKS.map((l) => (
                      <Link key={l.href} href={l.href} onClick={closeAll}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                  <div className="sh-mega-col">
                    <p className="sh-eyebrow">Collections</p>
                    {COLLECTIONS.map((c) => (
                      <Link key={c.slug} href={`/shop?collection=${c.slug}`} onClick={closeAll}>
                        {c.name}
                      </Link>
                    ))}
                  </div>
                  <div className="sh-mega-col">
                    <p className="sh-eyebrow">Contact</p>
                    {OCCASIONS.map((o) => (
                      <Link key={o.slug} href={`/shop/contact?occasion=${o.slug}`} onClick={closeAll}>
                        {o.name}
                      </Link>
                    ))}
                  </div>
                  <Link href="/shop/gifting" className="sh-mega-feature" onClick={closeAll}>
                    <div className="sh-mega-feature-img" style={{ backgroundImage: "url(/images/shop/gifting/hero.jpg)" }} />
                    <p className="sh-eyebrow">New</p>
                    <p className="sh-mega-feature-title">The Art of Gifting</p>
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/shop/contact" className="sh-nav-link">Contact</Link>
            <Link href="/bespoke" className="sh-nav-link">Bespoke</Link>
            <Link href="/about" className="sh-nav-link">About</Link>
          </nav>
        </div>

        <Link href="/" className="sh-logo" aria-label="Carpet Diem home">
          <Logo />
        </Link>

        <div className="sh-bar-right">
          <button className="sh-icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </button>
          {/* account and cart pages come with the backend */}
          <Link href="/account" className="sh-icon-btn sh-hide-mobile" aria-label="Account">
            <UserIcon />
          </Link>
          <Link href="/shop?wishlist=1" className="sh-icon-btn" aria-label={`Wishlist, ${ids.length} items`}>
            <HeartIcon />
            {ids.length > 0 && <span className="sh-count">{ids.length}</span>}
          </Link>
          <Link href="/cart" className="sh-icon-btn" aria-label="Cart, 0 items">
            <BagIcon />
          </Link>
        </div>
      </div>

      {/* ---------- Search overlay ---------- */}
      <div className={`sh-search ${searchOpen ? "is-open" : ""}`} role="dialog" aria-label="Search">
        <form onSubmit={submitSearch} className="sh-search-form">
          <SearchIcon size={22} />
          <input
            ref={searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artworks, collections…"
            aria-label="Search"
          />
          <button type="button" className="sh-icon-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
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
          <button className="sh-icon-btn" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <MobileGroup title="Shop" links={SHOP_LINKS} onNavigate={closeAll} />
        <MobileGroup
          title="Collections"
          links={COLLECTIONS.map((c) => ({ label: c.name, href: `/shop?collection=${c.slug}` }))}
          onNavigate={closeAll}
        />
        <MobileGroup
          title="Gifting"
          links={OCCASIONS.map((o) => ({ label: o.name, href: `/shop/gifting?occasion=${o.slug}` }))}
          onNavigate={closeAll}
        />
        <Link href="/bespoke" className="sh-drawer-link" onClick={closeAll}>Bespoke</Link>
        <Link href="/about" className="sh-drawer-link" onClick={closeAll}>About</Link>
        <Link href="/contact" className="sh-drawer-link" onClick={closeAll}>Contact</Link>
        <Link href="/account" className="sh-drawer-link" onClick={closeAll}>My account</Link>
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

function MobileGroup({
  title,
  links,
  onNavigate,
}: {
  title: string;
  links: { label: string; href: string }[];
  onNavigate: () => void;
}) {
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