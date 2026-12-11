import { cacheLife, cacheTag } from "next/cache";
import { dummyJsonFetch } from "@/lib/dummyjson-client";
import { toProduct, type RawProductListResponse } from "@/lib/mappers";
import type { ProductListResult } from "@/lib/types";

export const PRODUCTS_PER_PAGE = 12;

interface GetProductsParams {
  category?: string;
  page: number;
}

export async function getProducts({
  category,
  page,
}: GetProductsParams): Promise<ProductListResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const skip = (page - 1) * PRODUCTS_PER_PAGE;
  const path = category
    ? `/products/category/${encodeURIComponent(category)}?limit=${PRODUCTS_PER_PAGE}&skip=${skip}`
    : `/products?limit=${PRODUCTS_PER_PAGE}&skip=${skip}`;

  const raw = await dummyJsonFetch<RawProductListResponse>(path);

  return {
    products: raw.products.map((p) => toProduct(p)),
    total: raw.total,
    skip: raw.skip,
    limit: raw.limit,
  };
}
