"use client";

import { useEffect, useState } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const track = useAnalytics();
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timeout = setTimeout(() => setJustAdded(false), 2500);
    return () => clearTimeout(timeout);
  }, [justAdded]);

  function handleClick() {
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

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={product.stock <= 0}
        className="bg-brand text-brand-ink hover:bg-brand-deep cursor-pointer rounded-md px-6 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        {product.stock <= 0 ? "Fora de estoque" : "Adicionar à sacola"}
      </button>
      <p role="status" aria-live="polite" className="text-brand h-4 text-sm">
        {justAdded ? "Adicionado à sacola." : ""}
      </p>
    </div>
  );
}
