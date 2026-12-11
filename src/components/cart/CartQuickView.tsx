"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CartLink } from "@/components/cart/CartLink";
import { currencyFormatter } from "@/components/ui/Price";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart } from "@/hooks/useCart";
import { buildProductPath } from "@/lib/slug";
import type { CartItem } from "@/lib/types";

/** Atalho de desktop: abre um preview da sacola sem sair da página atual (ver pedido do usuário). */
export function CartQuickView() {
  const { items, subtotal, itemCount, updateQuantity, removeItem } = useCart();
  const track = useAnalytics();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  function handleRemove(item: CartItem) {
    removeItem(item.productId);
    track({
      name: "remove_from_cart",
      value: item.price * item.quantity,
      item: {
        item_id: String(item.productId),
        item_name: item.title,
        price: item.price,
        quantity: item.quantity,
      },
    });
  }

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative flex items-center">
      <CartLink />
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="cart-quick-view-panel"
        aria-label={
          open
            ? "Fechar visualização rápida da sacola"
            : "Visualização rápida da sacola"
        }
        className="text-ink-soft hover:text-brand ml-1 hidden size-6 cursor-pointer items-center justify-center lg:inline-flex"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path
            d="M5 7.5l5 5 5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          id="cart-quick-view-panel"
          role="dialog"
          aria-label="Sacola"
          className="bg-surface border-line absolute top-full right-0 z-40 mt-2 w-80 rounded-md border p-4 shadow-lg"
        >
          {items.length === 0 ? (
            <p className="text-ink-soft text-sm">Sua sacola está vazia.</p>
          ) : (
            <>
              <ul className="flex max-h-72 flex-col gap-3 overflow-y-auto">
                {items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-2">
                    <Link
                      href={buildProductPath({
                        id: item.productId,
                        title: item.title,
                      })}
                      onClick={() => setOpen(false)}
                      className="bg-surface-muted relative size-12 shrink-0 overflow-hidden rounded-sm"
                    >
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={buildProductPath({
                          id: item.productId,
                          title: item.title,
                        })}
                        onClick={() => setOpen(false)}
                        className="text-ink hover:text-brand line-clamp-1 text-xs font-medium"
                      >
                        {item.title}
                      </Link>
                      <div className="mt-1 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Diminuir quantidade de ${item.title}`}
                          className="text-ink hover:text-brand border-line flex size-5 cursor-pointer items-center justify-center rounded-sm border text-xs font-bold"
                        >
                          −
                        </button>
                        <span className="text-ink w-4 text-center text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Aumentar quantidade de ${item.title}`}
                          className="text-ink hover:text-brand border-line flex size-5 cursor-pointer items-center justify-center rounded-sm border text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remover ${item.title} da sacola`}
                      className="text-danger hover:text-danger/80 cursor-pointer text-xs font-medium"
                    >
                      Remover
                    </button>
                  </li>
                ))}
              </ul>

              <div className="border-line mt-3 flex items-center justify-between border-t pt-3">
                <span className="text-ink-soft text-xs">
                  {itemCount} {itemCount === 1 ? "item" : "itens"}
                </span>
                <span className="text-ink text-sm font-bold">
                  {currencyFormatter.format(subtotal)}
                </span>
              </div>

              <Link
                href="/sacola"
                onClick={() => setOpen(false)}
                className="bg-brand text-brand-ink hover:bg-brand-deep mt-3 block rounded-md px-4 py-2 text-center text-sm font-semibold transition-colors"
              >
                Ver sacola completa
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
