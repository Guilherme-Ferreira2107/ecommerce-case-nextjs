import { buildProductPath } from "./slug";
import type { Product } from "./types";

/**
 * JSON-LD para schema.org/Product. `url` fica relativa (ex. `/produto/1`) —
 * sem domínio canônico fixo até o deploy (ver docs/plan.md Fase 7).
 */
export function buildProductJsonLd(product: Product, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images,
    description: product.description,
    sku: String(product.id),
    ...(product.brand
      ? { brand: { "@type": "Brand", name: product.brand } }
      : {}),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "USD",
      price: product.discountedPrice.toFixed(2),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };
}

/** JSON-LD para schema.org/ItemList — página da vitrine, lista paginada de produtos. */
export function buildProductListJsonLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: buildProductPath(product),
      name: product.title,
    })),
  };
}

/** JSON.stringify + escape de `<` (evita XSS via injeção no `<script>` — ver docs oficiais de JSON-LD). */
export function toJsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
