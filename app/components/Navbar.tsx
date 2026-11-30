"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState, useSyncExternalStore } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Refined Gold Bars (995–999.9)", href: "/products/refined-gold-bars" },
      { label: "Raw Gold Bars", href: "/products/raw-gold-bars" },
      { label: "Gold Dust & Powder", href: "/products/gold-dust-powder" },
      { label: "Coltan", href: "/products/coltan" },
      { label: "Black Stone & Other Minerals", href: "/products/black-stone" },
    ],
  },
  { label: "Trade & Operations", href: "/trade-operations" },
  { label: "Partners", href: "/partners" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

function getHeroVisibility(isHome: boolean) {
  if (!isHome || typeof window === "undefined") return false;

  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return false;

  const rect = hero.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

function subscribeToHeroVisibility(
  isHome: boolean,
  onStoreChange: () => void
) {
  if (!isHome) return () => {};

  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return () => {};

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(onStoreChange, { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }

  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange);
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const mobileOpen = mobileMenuPath === pathname;
  const subscribe = useCallback(
    (onStoreChange: () => void) =>
      subscribeToHeroVisibility(isHome, onStoreChange),
    [isHome]
  );
  const getSnapshot = useCallback(() => getHeroVisibility(isHome), [isHome]);
  const heroVisible = useSyncExternalStore(subscribe, getSnapshot, () => false);

  // Transparent state: on homepage while hero is visible
  const isTransparent = isHome && heroVisible;

  return (
    <>
    {/* Keep the home hero behind the fixed navbar without shifting layout on scroll. */}
    <div aria-hidden="true" className={isHome ? "h-0" : "h-scale-lg-27"} />
    <header
      className={[
        "fixed top-0 inset-x-0 z-50",
        "transition-colors duration-300 ease-out",
        isTransparent
          ? "bg-transparent border-b border-transparent!"
          : "bg-primary border-b border-primary-container! backdrop-blur-sm",
      ].join(" ")}
    >
      <div className={`max-w-7xl mx-auto px-scale-sm-6 lg:px-scale-md-8 ${isTransparent ? "h-scale-lg-28 sm:h-scale-lg-34 lg:h-scale-lg-44 py-scale-sm-4" :"h-scale-lg-27 py-scale-sm-3"} flex items-center justify-between gap-scale-sm-6`}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-scale-sm-3 shrink-0">
          <div className={`${isTransparent ? "w-scale-lg-24 h-scale-lg-24 sm:w-scale-lg-30 sm:h-scale-lg-30 lg:w-scale-lg-40 lg:h-scale-lg-40" :"w-scale-lg-24 h-scale-lg-24"} flex items-center justify-center`}>
            <img
              src="/images/oec-congo-mineral-exportation-trading-logo.png"
              alt="O.E.C. Congo Mineral Exportation and Trading logo"
              className={[
                "w-full h-full object-contain transition-[filter] duration-300 ease-out",
              ].join(" ")}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-scale-sm-7">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={[
                    "inline-flex items-center gap-scale-sm-1 font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] py-scale-sm-1 transition-colors duration-150 ease-out",
                    pathname.startsWith(link.href)
                      ? "text-accent border-b-2 border-accent!"
                      : isTransparent
                      ? "text-white/90 hover:text-accent"
                      : "text-on-primary/85 hover:text-accent",
                  ].join(" ")}
                >
                  <span>{link.label}</span>
                  <svg className="w-4 h-4 transition-transform duration-200 ease-out group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>
                {/* Dropdown — always uses solid surface; unaffected by transparent state */}
                <div className="opacity-0 invisible translate-y-1.5 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:pointer-events-auto transition-all duration-200 ease-out absolute left-0 top-full pt-scale-sm-2 w-64 z-50">
                  <div className="bg-surface text-on-surface border border-outline-variant! rounded-md shadow-[0_12px_32px_rgba(16,28,44,0.12)] py-scale-sm-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-scale-sm-4 py-scale-sm-2.5 font-body text-[14px] leading-[20px] text-on-surface hover:bg-surface-container-low hover:text-deep-navy hover:pl-scale-sm-5 transition-all duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] py-scale-sm-1 transition-colors duration-150 ease-out",
                  pathname === link.href
                    ? "text-accent border-b-2 border-accent!"
                    : isTransparent
                    ? "text-white/90 hover:text-accent"
                    : "text-on-primary/85 hover:text-accent",
                ].join(" ")}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-scale-sm-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center gap-scale-sm-2 bg-accent text-on-accent font-label font-semibold text-[14px] leading-[20px] tracking-[0.2px] px-scale-sm-5 py-scale-sm-2.5 rounded transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_8px_20px_-4px_rgba(201,163,78,0.4)] active:translate-y-0 active:scale-[0.98]"
          >
            Request an Enquiry
          </Link>
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuPath(mobileOpen ? null : pathname)}
            className={[
              "inline-flex items-center justify-center w-10 h-10 rounded text-on-primary transition-colors duration-150 ease-out lg:hidden",
              isTransparent
                ? "border border-white/40! text-white hover:bg-white/10"
                : "hover:bg-on-primary/10",
            ].join(" ")}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav — always solid/opaque, regardless of hero state */}
      {mobileOpen && (
        <div className="menu-slide-in lg:hidden bg-primary text-on-primary border-t border-primary-container! px-scale-sm-6 py-scale-sm-4 flex flex-col gap-scale-sm-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuPath(null)}
              className={`font-label font-semibold text-[14px] leading-[20px] py-scale-sm-1 transition-colors duration-150 ${
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                  ? "text-accent"
                  : "text-on-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuPath(null)}
            className="mt-scale-sm-2 btn-primary text-center"
          >
            Request an Enquiry
          </Link>
        </div>
      )}
    </header>
  </>
  );
}
