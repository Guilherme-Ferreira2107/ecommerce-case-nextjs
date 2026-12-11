"use client";

import { useEffect, useState } from "react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCartActions, useCartItemQuantity } from "@/hooks/useCart";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, updateQuantity, removeItem } = useCartActions();
  const quantity = useCartItemQuantity(product.id);
  const hydrated = useCartHydrated();
  const track = useAnalytics();
  const [justAdded, setJustAdded] = useState(false);
  const outOfStock = product.stock <= 0;

  useEffect(() => {
    if (!justAdded) return;
    const timeout = setTimeout(() => setJustAdded(false), 2500);
    return () => clearTimeout(timeout);
  }, [justAdded]);

  function handleAdd() {
    addItem({
      productId: product.id,
      title: product.title,
      price: product.discountedPrice,
      thumbnail: product.thumbnail,
    });
    track({
      name: "add_to_cart",
      value: product.discountedPrice,
      item: {
        item_id: String(product.id),
        item_name: product.title,
        category: product.category.slug,
        price: product.discountedPrice,
        quantity: 1,
      },
    });
    setJustAdded(true);
  }

  function handleRemove() {
    removeItem(product.id);
    track({
      name: "remove_from_cart",
      value: product.discountedPrice * quantity,
      item: {
        item_id: String(product.id),
        item_name: product.title,
        category: product.category.slug,
        price: product.discountedPrice,
        quantity,
      },
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {!hydrated ? (
        <div
          aria-hidden="true"
          className="bg-surface-muted h-11 w-44 animate-pulse rounded-md"
        />
      ) : quantity > 0 ? (
        <div className="flex items-center gap-3">
          <QuantityStepper
            quantity={quantity}
            onChange={(nextQuantity) =>
              updateQuantity(product.id, nextQuantity)
            }
            itemLabel={product.title}
            max={product.stock}
          />
          <button
            type="button"
            onClick={handleRemove}
            className="text-danger hover:text-danger/80 cursor-pointer text-sm font-medium"
          >
            Remover da sacola
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock}
          className="bg-brand text-brand-ink hover:bg-brand-deep cursor-pointer rounded-md px-6 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          {outOfStock ? "Fora de estoque" : "Adicionar à sacola"}
        </button>
      )}
      <p role="status" aria-live="polite" className="text-brand h-4 text-sm">
        {justAdded ? "Adicionado à sacola." : ""}
      </p>
    </div>
  );
}
