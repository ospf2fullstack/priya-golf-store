"use client";

import { useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartProvider";

const navItems = [
  { href: "#new-arrivals", label: "New Arrivals" },
  { href: "#apparel", label: "Apparel" },
  { href: "#accessories", label: "Accessories" },
  { href: "#golf-essentials", label: "Golf Essentials" },
  { href: "#about", label: "About Us" },
  { href: "#gift-cards", label: "Gift Cards" },
];

function IconButton({
  label,
  children,
  badge,
}: {
  label: string;
  children: ReactNode;
  badge?: number;
}) {
  return (
    <button
      type="button"
      className="relative rounded-full p-2 text-navy transition hover:bg-navy/5"
      aria-label={label}
    >
      {children}
      {badge && badge > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-pink px-1 text-[10px] font-semibold text-white">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, lastAdded } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-navy/8 bg-cream/95 backdrop-blur">
      <div className="bg-pink px-4 py-2 text-center text-[12px] font-medium tracking-wide text-white">
        Free shipping on orders $75+ &nbsp;|&nbsp; Junior golf from South Louisiana
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 lg:px-6">
        <a href="#top" className="min-w-0" aria-label="Petite Pelican home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-semibold tracking-[0.08em] text-navy uppercase transition hover:text-pink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <IconButton label="Search">
            <SearchIcon />
          </IconButton>
          <IconButton label="Account">
            <AccountIcon />
          </IconButton>
          <IconButton label="Wishlist">
            <HeartIcon />
          </IconButton>
          <IconButton label={`Cart, ${count} items`} badge={count}>
            <CartIcon />
          </IconButton>
          <button
            type="button"
            className="rounded-full p-2 text-navy lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          className="border-t border-navy/8 bg-cream px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-1 text-sm font-semibold tracking-[0.08em] text-navy uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {lastAdded ? `${lastAdded} added to cart. ${count} items in cart.` : ""}
      </p>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16.5 20 20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5.5 19c1.4-3.2 3.8-4.8 6.5-4.8S17.1 15.8 18.5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 19s-6.5-4.1-8.4-7.4C2 9.2 3.2 6 6.4 6c1.8 0 3.1 1 3.6 2.2C10.5 7 11.8 6 13.6 6c3.2 0 4.4 3.2 2.8 5.6C18.5 14.9 12 19 12 19Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.7L6 7Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 7 5 4H3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
