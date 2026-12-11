"use client";

import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart, useCartItemQuantity } from "@/hooks/useCart";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { buildProductPath } from "@/lib/slug";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  index?: number;
}

export function ProductCard({
  product,
  priority = false,
  index = 0,
}: ProductCardProps) {
  const track = useAnalytics();
  const { addItem, updateQuantity } = useCart();
  const quantity = useCartItemQuantity(product.id);
  const hydrated = useCartHydrated();
  const outOfStock = product.stock <= 0;

  function stopNavigation(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  function handleAddToCart(event: React.MouseEvent) {
    stopNavigation(event);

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
  }

  function handleStepChange(event: React.MouseEvent, nextQuantity: number) {
    stopNavigation(event);
    updateQuantity(product.id, nextQuantity);
  }

  return (
    <Link
      href={buildProductPath(product)}
      onClick={() =>
        track({
          name: "select_item",
          item: {
            item_id: String(product.id),
            item_name: product.title,
            category: product.category.slug,
            price: product.discountedPrice,
          },
        })
      }
      style={{ animationDelay: `${Math.min(index, 7) * 40}ms` }}
      className="rise-in group border-line bg-surface flex flex-col gap-2 rounded-md border p-3 transition-shadow hover:shadow-md"
    >
      <div className="bg-surface-muted relative aspect-square overflow-hidden rounded-sm">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute bottom-2 left-2">
          <Price
            variant="tag"
            price={product.price}
            discountedPrice={product.discountedPrice}
            discountPercentage={product.discountPercentage}
          />
        </div>

        {!hydrated ? (
          <div
            aria-hidden="true"
            className="bg-surface-muted border-line absolute right-2 bottom-2 size-8 animate-pulse rounded-full border"
          />
        ) : quantity > 0 ? (
          <div
            className="bg-surface border-line absolute right-2 bottom-2 flex items-center rounded-full border shadow-sm"
            onClick={stopNavigation}
          >
            <button
              type="button"
              onClick={(event) => handleStepChange(event, quantity - 1)}
              aria-label={`Diminuir quantidade de ${product.title}`}
              className="text-ink hover:text-brand flex size-7 cursor-pointer items-center justify-center text-sm font-bold"
            >
              −
            </button>
            <span className="text-ink w-5 text-center text-xs font-semibold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={(event) => handleStepChange(event, quantity + 1)}
              disabled={quantity >= product.stock}
              aria-label={`Aumentar quantidade de ${product.title}`}
              className="text-ink hover:text-brand flex size-7 cursor-pointer items-center justify-center text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label={
              outOfStock
                ? "Fora de estoque"
                : `Adicionar ${product.title} à sacola`
            }
            className="bg-brand text-brand-ink hover:bg-brand-deep absolute right-2 bottom-2 flex size-8 cursor-pointer items-center justify-center rounded-full shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="size-4"
              aria-hidden="true"
            >
              <path
                d="M10 4v12M4 10h12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>
      <p className="text-ink line-clamp-2 text-sm font-medium">
        {product.title}
      </p>
      <p role="status" aria-live="polite" className="sr-only">
        {quantity > 0 ? `${quantity} na sacola.` : ""}
      </p>
    </Link>
  );
}
