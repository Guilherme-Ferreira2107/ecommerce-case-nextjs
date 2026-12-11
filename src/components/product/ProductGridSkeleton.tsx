import { PRODUCTS_PER_PAGE } from "@/services/products.service";

export function ProductGridSkeleton() {
  return (
    <div
      role="status"
      aria-label="Carregando produtos"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
    >
      {Array.from({ length: PRODUCTS_PER_PAGE }).map((_, i) => (
        <div
          key={i}
          className="border-line flex flex-col gap-2 rounded-lg border p-3"
        >
          <div className="bg-surface-muted aspect-square animate-pulse rounded-md" />
          <div className="bg-surface-muted h-4 animate-pulse rounded" />
          <div className="bg-surface-muted h-4 w-1/2 animate-pulse rounded" />
        </div>
      ))}
    </div>
  );
}
