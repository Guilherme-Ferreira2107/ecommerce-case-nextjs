"use client";

import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useAnalytics } from "@/hooks/useAnalytics";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const track = useAnalytics();

  return (
    <Link
      href={`/produto/${product.id}`}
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
      className="group border-line bg-surface flex flex-col gap-2 rounded-lg border p-3 transition-shadow hover:shadow-md"
    >
      <div className="bg-surface-muted relative aspect-square overflow-hidden rounded-md">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <p className="text-ink line-clamp-2 text-sm font-medium">
        {product.title}
      </p>
      <Price
        price={product.price}
        discountedPrice={product.discountedPrice}
        discountPercentage={product.discountPercentage}
      />
    </Link>
  );
}
