import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryFilterBar } from "@/components/product/CategoryFilterBar";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductGridSkeleton } from "@/components/product/ProductGridSkeleton";
import { BRAND } from "@/lib/brand";
import { getCategories } from "@/services/categories.service";

export const metadata: Metadata = {
  // title.template from the root layout doesn't reach this page — see ADR #5 addendum.
  title: `Vitrine · ${BRAND.name}`,
  description: BRAND.description,
};

export default function Home(props: PageProps<"/">) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-brand text-xs font-semibold tracking-[0.2em] uppercase">
          {BRAND.tagline}
        </p>
        <h1 className="font-display text-ink text-5xl font-black tracking-tight uppercase sm:text-6xl">
          Vitrine
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="bg-surface-muted h-9 w-full animate-pulse rounded-full" />
        }
      >
        <CategoryFilters />
      </Suspense>
      <Suspense fallback={<ProductGridSkeleton />}>
        <ResolvedProductGrid searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function CategoryFilters() {
  const categories = await getCategories();
  return <CategoryFilterBar categories={categories} />;
}

async function ResolvedProductGrid({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const params = await searchParams;
  const category =
    typeof params.category === "string" ? params.category : undefined;
  const pageParam = typeof params.page === "string" ? Number(params.page) : 1;
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  return <ProductGrid category={category} page={page} />;
}
