"use client";

import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useAnalytics } from "@/hooks/useAnalytics";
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
      </div>
      <p className="text-ink line-clamp-2 text-sm font-medium">
        {product.title}
      </p>
    </Link>
  );
}
