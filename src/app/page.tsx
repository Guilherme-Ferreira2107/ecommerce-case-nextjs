import { Suspense } from "react";
import { CategoryFilterBar } from "@/components/product/CategoryFilterBar";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductGridSkeleton } from "@/components/product/ProductGridSkeleton";
import { getCategories } from "@/services/categories.service";

export default function Home(props: PageProps<"/">) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-ink text-2xl font-bold">Vitrine</h1>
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
