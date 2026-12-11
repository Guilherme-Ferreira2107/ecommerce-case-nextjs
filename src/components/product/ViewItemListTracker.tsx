"use client";

import { useEffect } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import type { Product } from "@/lib/types";

interface ViewItemListTrackerProps {
  products: Product[];
  category?: string;
}

export function ViewItemListTracker({
  products,
  category,
}: ViewItemListTrackerProps) {
  const track = useAnalytics();
  const ids = products.map((p) => p.id).join(",");

  useEffect(() => {
    if (products.length === 0) return;

    track({
      name: "view_item_list",
      category,
      items: products.map((p) => ({
        item_id: String(p.id),
        item_name: p.title,
        category: p.category.slug,
        price: p.discountedPrice,
      })),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `ids` is the stable dependency; `products`/`track` are recreated every render
  }, [ids, category]);

  return null;
}
