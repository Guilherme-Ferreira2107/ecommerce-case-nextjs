"use client";

import Link from "next/link";
import { useCart } from "@/hooks/useCart";

export function CartLink() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/sacola"
      aria-label={itemCount > 0 ? `Sacola, ${itemCount} itens` : "Sacola"}
      className="text-ink hover:text-brand relative pr-3 text-sm font-semibold"
    >
      Sacola
      {itemCount > 0 && (
        <span
          aria-hidden="true"
          className="bg-brand text-brand-ink absolute -top-2 -right-3 flex size-5 min-w-5 items-center justify-center rounded-full px-0.5 text-xs font-bold"
        >
          {itemCount}
        </span>
      )}
    </Link>
  );
}
