"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CartQuickView } from "@/components/cart/CartQuickView";
import { BRAND } from "@/lib/brand";

/** Header fixo que encolhe após o primeiro scroll, pra economizar espaço vertical. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="border-line bg-surface sticky top-0 z-40 border-b">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-[padding] duration-200 sm:px-6 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <Link
          href="/"
          className={`font-display text-ink font-extrabold tracking-wide uppercase transition-[font-size] duration-200 ${
            scrolled ? "text-lg" : "text-xl"
          }`}
        >
          {BRAND.name}
        </Link>
        <CartQuickView />
      </div>
    </header>
  );
}
