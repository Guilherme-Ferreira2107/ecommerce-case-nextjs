"use client";

import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart } from "@/hooks/useCart";
import { useCartHydrated } from "@/hooks/useCartHydrated";

interface ClearCartButtonProps {
  className?: string;
}

/** Esvazia a sacola inteira — reusado na `/sacola` e na PDP (ver pedido do usuário). */
export function ClearCartButton({
  className = "text-danger hover:text-danger/80 cursor-pointer text-sm font-medium",
}: ClearCartButtonProps) {
  const { items, itemCount, clear } = useCart();
  const hydrated = useCartHydrated();
  const track = useAnalytics();

  if (!hydrated || itemCount === 0) return null;

  function handleClick() {
    for (const item of items) {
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
    clear();
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      Esvaziar sacola
    </button>
  );
}
