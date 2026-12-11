# Spec — Página de Produto (PDP)

Requisito do case: "dados do produto, galeria de imagens e botão 'Adicionar à sacola'. A página deve ser indexável (SEO: título, meta description e dados estruturados de produto)."

## Critérios de aceite

1. `/produto/[id]` renderiza título, descrição, preço (com desconto se houver), categoria, avaliação e estoque do produto.
2. Galeria de imagens navegável — thumbnails clicáveis e também operáveis por teclado (`tabindex`, `Enter`/`Space` trocam a imagem principal, `aria-label` descritivo).
3. Botão "Adicionar à sacola" chama o store do carrinho (ver `sacola.md`) e dá feedback visível (texto ou toast) de que o item foi adicionado — com anúncio para leitor de tela (`aria-live`).
4. SEO: `generateMetadata` preenche `title` e `description` com dados reais do produto (não genéricos); JSON-LD `schema.org/Product` embutido na página com `name`, `image`, `description`, `offers.price`, `offers.availability`.
5. Produto inexistente (`id` fora do catálogo) retorna 404 tratado (`not-found.tsx`), não erro genérico.
6. Estado de **carregamento** e de **erro de rede** tratados (`loading.tsx`/`error.tsx`).
7. Responsivo: galeria e informações reorganizam-se em mobile sem quebrar.
8. Instrumentação: `view_item` ao montar a página.

## Decisão de renderização

Cache Components (`cacheComponents: true`) — ver `docs/decisions.md` item 5. `services/products.service.ts` expõe `getProduct(id)` com `'use cache'` + `cacheLife('hours')` + `cacheTag('products')`; `generateMetadata` e a própria página chamam a mesma função (mesma cache entry, sem busca duplicada). `generateStaticParams` pré-computa os ids mais relevantes (ex.: os exibidos na primeira página da Vitrine); os demais ids resolvem sob demanda com o mesmo cache.
