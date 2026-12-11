"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { ClearCartButton } from "@/components/cart/ClearCartButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart } from "@/hooks/useCart";

export default function SacolaPage() {
  const { items, subtotal, itemCount } = useCart();
  const track = useAnalytics();
  const viewCartFired = useRef(false);

  useEffect(() => {
    // `persist` hidrata o store do localStorage num tick depois do mount, então
    // `items` pode chegar vazio na primeira renderização — dispara só quando
    // (e na primeira vez que) a hidratação popular a sacola.
    if (viewCartFired.current || items.length === 0) return;
    viewCartFired.current = true;
    track({
      name: "view_cart",
      value: subtotal,
      items: items.map((item) => ({
        item_id: String(item.productId),
        item_name: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
    });
  }, [items, subtotal, track]);

  if (items.length === 0) {
    return (
      <EmptyState
        title="Sua sacola está vazia"
        description="Adicione produtos da vitrine para vê-los aqui."
        action={
          <Link href="/" className="text-brand font-medium hover:underline">
            Ir para a vitrine
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-ink text-3xl font-extrabold uppercase">
          Sacola
        </h1>
        <ClearCartButton />
      </div>
      <ul className="border-line rounded-lg border px-5">
        {items.map((item) => (
          <CartLineItem key={item.productId} item={item} />
        ))}
      </ul>
      <CartSummary subtotal={subtotal} itemCount={itemCount} />
    </div>
  );
}
