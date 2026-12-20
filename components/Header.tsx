"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartContext";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/products" },
  { label: "Our Story", href: "/story" },
  { label: "Takeaway Order", href: "/order" },
];

export default function Header() {
  const pathname = usePathname();
  const { totalItems, subtotal, hydrated, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="topbar-pill">
              <span className="topbar-dot" aria-hidden="true" />
              Mon–Sat · 7:30 PM – 10:30 PM
            </span>
            <span>Periyar, Madurai · Since 2022</span>
          </div>
          <div className="topbar-right">
            <a
              href="https://wa.me/919488270932"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: +91 94882 70932
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/order" style={{ fontWeight: 700, color: "#fde3a7" }}>
              Online Pay &amp; COT ↗
            </Link>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link className="brand-lockup" href="/" aria-label="CookOnStay home">
            <span className="brand-logo-frame">
              <Image
                className="brand-logo-img"
                src="/images/cookonstay-logo.webp"
                alt="CookOnStay logo"
                width={84}
                height={84}
                quality={95}
                loading="eager"
              />
            </span>
            <span className="brand-text">
              <span className="brand-name">CookOnStay</span>
              <span className="brand-sub">It Feels Like Home</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-trigger"
              onClick={openDrawer}
              aria-label={`Open takeaway bag with ${hydrated ? totalItems : 0} items`}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 7h12l-1 13H7L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
              <span>
                {hydrated && totalItems > 0 ? `₹${subtotal}` : "Bag"}
              </span>
              <span className="bag-count">{hydrated ? totalItems : 0}</span>
            </button>

            <Link className="btn btn-primary btn-sm header-order-btn" href="/order">
              Order Takeaway
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setOpenForPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setOpenForPath(null)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-header">
              <div className="brand-text">
                <span className="brand-name" style={{ fontSize: 19 }}>
                  CookOnStay
                </span>
                <span className="brand-sub">Takeaway Only · Madurai</span>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setOpenForPath(null)}
                aria-label="Close navigation menu"
              >
                ✕
              </button>
            </div>

            <div className="mobile-nav-list">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`mobile-nav-link ${
                    pathname === item.href ? "active" : ""
                  }`}
                  onClick={() => setOpenForPath(null)}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>

            <div
              style={{
                marginTop: "auto",
                padding: 14,
                borderRadius: 16,
                background: "var(--surface-warm)",
                border: "1px solid var(--border)",
                fontSize: 12,
                color: "var(--ink-muted)",
              }}
            >
              <strong style={{ display: "block", color: "var(--maroon)", marginBottom: 4 }}>
                Takeaway Only · Mon–Sat, 7:30 PM – 10:30 PM
              </strong>
              Shop &amp; takeaway pickup open Monday to Saturday from 7:30 PM to
              10:30 PM in Periyar, Madurai (Sunday closed). Online Payment &amp;
              Cash on Takeaway (COT) accepted.
            </div>
          </nav>
        </>
      ) : null}
    </>
  );
}
