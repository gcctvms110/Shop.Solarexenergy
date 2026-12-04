"use client";

import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { getCart, getComparedIds, STORE_UPDATED_EVENT } from "@/lib/store-state";

function ClerkHeaderActions() {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) return null;

  return isSignedIn ? (
    <>
      <Link href="/account">My dashboard</Link>
      <UserButton />
    </>
  ) : (
    <>
      <Link href="/sign-in">Sign in</Link>
      <Link href="/sign-up">Create account</Link>
    </>
  );
}

export function StoreHeader() {
  const [cartCount, setCartCount] = useState(0);
  const [compareCount, setCompareCount] = useState(0);
  const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  useEffect(() => {
    const refreshCounts = () => {
      setCartCount(getCart().reduce((total, line) => total + line.quantity, 0));
      setCompareCount(getComparedIds().length);
    };

    refreshCounts();
    window.addEventListener(STORE_UPDATED_EVENT, refreshCounts);
    return () => window.removeEventListener(STORE_UPDATED_EVENT, refreshCounts);
  }, []);

  return (
    <header className="site-header">
      <div className="announcement">
        Solar products for homes and businesses <span>·</span> Karachi, Pakistan
      </div>
      <div className="header-main container">
        <Link className="brand" href="/" aria-label="Solarex Energy home">
          <span className="brand-symbol">S</span>
          <span>SOLAREX<small>ENERGY</small></span>
        </Link>
        <form className="search-form" action="/products">
          <label className="visually-hidden" htmlFor="store-search">Search products</label>
          <input id="store-search" name="q" placeholder="Search products..." />
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <div className="header-actions">
          {clerkConfigured ? <ClerkHeaderActions /> : (
            <>
              <Link href="/sign-in">Sign in</Link>
              <Link href="/sign-up">Create account</Link>
            </>
          )}
          <Link href="/compare">Compare <span className="count-pill">{compareCount}</span></Link>
          <Link className="cart-button" href="/cart">Cart <span className="count-pill">{cartCount}</span></Link>
        </div>
      </div>
      <nav className="main-nav">
        <div className="container nav-links">
          <Link href="/">Home</Link>
          <Link href="/products">All products</Link>
          <Link href="/products?category=battery">Batteries</Link>
          <Link href="/products?category=inverter">Inverters</Link>
          <Link href="/compare">Compare products</Link>
        </div>
      </nav>
    </header>
  );
}
