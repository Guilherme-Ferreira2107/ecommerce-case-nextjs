"use client";

import { useEffect } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import type { Product } from "@/lib/types";

export function ViewItemTracker({ product }: { product: Product }) {
  const track = useAnalytics();

  useEffect(() => {
    track({
      name: "view_item",
      item: {
        item_id: String(product.id),
        item_name: product.title,
        category: product.category.slug,
        price: product.discountedPrice,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once per product id; `track`/`product` identity changes every render
  }, [product.id]);

  return null;
}
