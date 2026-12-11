"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? undefined;
  const page = Number(searchParams.get("page") ?? "1") || 1;

  const buildUrl = useCallback(
    (next: { category?: string; page?: number }) => {
      const params = new URLSearchParams(searchParams.toString());

      if (next.category === undefined) {
        params.delete("category");
      } else {
        params.set("category", next.category);
      }

      if (!next.page || next.page <= 1) {
        params.delete("page");
      } else {
        params.set("page", String(next.page));
      }

      const query = params.toString();
      return query ? `${pathname}?${query}` : pathname;
    },
    [pathname, searchParams],
  );

  const setCategory = useCallback(
    (nextCategory: string | undefined) => {
      router.push(buildUrl({ category: nextCategory, page: 1 }));
    },
    [buildUrl, router],
  );

  const setPage = useCallback(
    (nextPage: number) => {
      router.push(buildUrl({ category, page: nextPage }));
    },
    [buildUrl, category, router],
  );

  return { category, page, setCategory, setPage };
}
