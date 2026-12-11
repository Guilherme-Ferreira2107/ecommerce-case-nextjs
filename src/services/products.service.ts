import { cacheLife, cacheTag } from "next/cache";
import { DummyJsonError, dummyJsonFetch } from "@/lib/dummyjson-client";
import {
  toProduct,
  toProductListResult,
  type RawProduct,
  type RawProductListResponse,
} from "@/lib/mappers";
import type { Product, ProductListResult } from "@/lib/types";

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
  return toProductListResult(raw);
}

export async function getProduct(id: number): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  try {
    const raw = await dummyJsonFetch<RawProduct>(`/products/${id}`);
    return toProduct(raw);
  } catch (err) {
    if (err instanceof DummyJsonError && err.status === 404) {
      return null;
    }
    throw err;
  }
}
