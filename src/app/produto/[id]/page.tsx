import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ViewItemTracker } from "@/components/product/ViewItemTracker";
import { Price } from "@/components/ui/Price";
import { buildProductJsonLd, toJsonLdScript } from "@/lib/seo";
import { buildProductPath, parseProductId } from "@/lib/slug";
import { getProduct, getProducts } from "@/services/products.service";

export async function generateStaticParams() {
  const result = await getProducts({ page: 1 });
  return result.products.map((product) => ({
    id: buildProductPath(product).replace("/produto/", ""),
  }));
}

export async function generateMetadata(
  props: PageProps<"/produto/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const productId = parseProductId(id);
  const product = productId !== null ? await getProduct(productId) : null;

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  const canonical = buildProductPath(product);

  return {
    title: product.title,
    description: product.description,
    alternates: { canonical },
    openGraph: {
      title: product.title,
      description: product.description,
      url: canonical,
      images: product.images,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description,
      images: product.images,
    },
  };
}

export default async function ProductPage(props: PageProps<"/produto/[id]">) {
  const { id } = await props.params;
  const productId = parseProductId(id);

  if (productId === null) {
    notFound();
  }

  const product = await getProduct(productId);

  if (!product) {
    notFound();
  }

  const canonicalPath = buildProductPath(product);
  if (`/produto/${id}` !== canonicalPath) {
    permanentRedirect(canonicalPath);
  }

  const jsonLd = buildProductJsonLd(product, canonicalPath);

  return (
    <div className="flex flex-col gap-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }}
      />
      <ViewItemTracker product={product} />

      <Link href="/" className="text-ink-soft hover:text-brand text-sm">
        ← Voltar à vitrine
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} productTitle={product.title} />

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-brand text-xs font-semibold tracking-[0.15em] uppercase">
              {product.category.name}
            </p>
            <h1 className="font-display text-ink text-3xl font-black tracking-tight sm:text-4xl">
              {product.title}
            </h1>
            {product.brand && (
              <p className="text-ink-faint text-sm">{product.brand}</p>
            )}
          </div>

          <Price
            price={product.price}
            discountedPrice={product.discountedPrice}
            discountPercentage={product.discountPercentage}
          />

          <p className="text-ink-soft text-sm">{product.description}</p>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-ink-faint">Avaliação</dt>
              <dd className="text-ink font-medium">
                {product.rating.toFixed(1)} / 5
              </dd>
            </div>
            <div>
              <dt className="text-ink-faint">Estoque</dt>
              <dd className="text-ink font-medium">
                {product.stock > 0 ? `${product.stock} unidades` : "Esgotado"}
              </dd>
            </div>
          </dl>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
