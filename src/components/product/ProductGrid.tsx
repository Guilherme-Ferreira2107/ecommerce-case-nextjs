import { EmptyState } from "@/components/ui/EmptyState";
import { buildProductListJsonLd, toJsonLdScript } from "@/lib/seo";
import { getProducts } from "@/services/products.service";
import { Pagination } from "./Pagination";
import { ProductCard } from "./ProductCard";
import { ViewItemListTracker } from "./ViewItemListTracker";

interface ProductGridProps {
  category?: string;
  page: number;
}

export async function ProductGrid({ category, page }: ProductGridProps) {
  const result = await getProducts({ category, page });

  if (result.products.length === 0) {
    return (
      <EmptyState
        title="Essa tag ainda não tem peças"
        description="Tente outra categoria ou volte para ver a vitrine completa."
      />
    );
  }

  const jsonLd = buildProductListJsonLd(result.products);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <ViewItemListTracker products={result.products} category={category} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {result.products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
            index={index}
          />
        ))}
      </div>
      <Pagination total={result.total} limit={result.limit} />
    </>
  );
}
