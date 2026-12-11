"use client";

import Link from "next/link";
import { useCartItemCount } from "@/hooks/useCart";
import { useCartHydrated } from "@/hooks/useCartHydrated";

export function CartLink() {
  const itemCount = useCartItemCount();
  const hydrated = useCartHydrated();
  const showBadge = hydrated && itemCount > 0;

  return (
    <Link
      href="/sacola"
      aria-label={showBadge ? `Sacola, ${itemCount} itens` : "Sacola"}
      className="text-ink hover:text-brand relative pr-3 text-sm font-semibold"
    >
      Sacola
      {showBadge && (
        <span
          aria-hidden="true"
          className="bg-brand text-brand-ink rise-in absolute -top-2 -right-3 flex size-5 min-w-5 items-center justify-center rounded-full px-0.5 text-xs font-bold"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}
