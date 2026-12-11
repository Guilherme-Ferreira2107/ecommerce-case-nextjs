import { cacheLife, cacheTag } from "next/cache";
import { dummyJsonFetch } from "@/lib/dummyjson-client";
import { toCategory, type RawCategory } from "@/lib/mappers";
import type { Category } from "@/lib/types";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  const raw = await dummyJsonFetch<RawCategory[]>("/products/categories");
  return raw.map(toCategory);
}
