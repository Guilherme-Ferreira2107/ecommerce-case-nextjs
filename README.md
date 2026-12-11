# Veloura — Vitrine, Produto e Sacola

Case técnico de front-end: um fluxo simplificado de e-commerce (listagem de produtos → página de produto → sacola) construído com Next.js 16 (App Router) e consumindo a API pública [DummyJSON](https://dummyjson.com/). "Veloura" é uma marca fictícia criada só para este exercício — não é uma loja real.

**Deploy ao vivo:** [ecommerce-case-nextjs.vercel.app](https://ecommerce-case-nextjs.vercel.app/)

## Stack

- **Next.js 16** (App Router, React Server Components, [Cache Components](https://nextjs.org/docs/app/getting-started/cache-components))
- **TypeScript** (`strict` + `noUncheckedIndexedAccess`)
- **Tailwind CSS v4** (CSS-first, sem `tailwind.config.ts`)
- **Zustand** + middleware `persist` (estado da sacola, sobrevive a reload)
- **Vitest** + React Testing Library (unit/integration)
- **Playwright** (E2E)

Sem backend próprio: o fetch à DummyJSON acontece em Server Components, sem API routes/BFF.

## Como rodar

Não há variáveis de ambiente — a API consumida (DummyJSON) é pública.

```bash
npm install

npm run dev              # http://localhost:3000

npm run build             # build de produção
npm run start

npm run test               # Vitest (unit/integration)
npm run test:coverage

npm run e2e                 # Playwright E2E (builda e sobe o server sozinho se precisar)

npm run lint
npm run format:check
```

## Funcionalidades

- **Vitrine** (`/`): grade de produtos, filtro por categoria e paginação refletidos na URL (link compartilhável), estados de carregamento/vazio/erro, navegação completa por teclado.
- **Produto** (`/produto/[id]`): galeria de imagens navegável por teclado, dados estruturados `schema.org/Product` (JSON-LD), `generateMetadata`/`generateStaticParams`, botão "Adicionar à sacola" com feedback acessível (`aria-live`).
- **Sacola** (`/sacola`): listar, alterar quantidade, remover, subtotal calculado, estado vazio — persiste em `localStorage`, sobrevive a reload.
- **Rastreamento de eventos**: catálogo tipado (`view_item_list`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`) empilhado em `window.dataLayer`, pronto para plugar GTM/GA4 — ver `docs/tracking-plan.md`.

Critérios de aceite detalhados por tela em `docs/spec/`.

## Arquitetura

Regra de dependência unidirecional entre camadas — componentes nunca chamam `services/` direto; client components só falam com `hooks/`:

```mermaid
flowchart TD
  App["app/ (rotas: Server + Client Components)"]
  Comp["components/ (ui, product, cart)\napresentacional, só props"]
  Hooks["hooks/ (useCart, useProductFilters, useAnalytics)"]
  Services["services/ (products, categories)"]
  Store["store/ (cart.store — Zustand+persist)"]
  Lib["lib/ (types, dummyjson-client,\nmappers, seo, analytics, brand)"]

  App --> Comp
  App --> Hooks
  Comp --> Hooks
  Hooks --> Services
  Hooks --> Store
  Services --> Lib
  Store --> Lib
```

Sem repository pattern/interfaces/DI — são funções simples, porque só existe uma fonte de dados (DummyJSON) e nenhum requisito pede múltiplos adaptadores (YAGNI consciente, ver ADR #2).

## Decisões técnicas e trade-offs

Registro completo em formato ADR (contexto → decisão → consequência) em **[`docs/decisions.md`](docs/decisions.md)**. Resumo:

1. **App Router + RSC**, não Pages Router — fetch no servidor, menos estado de loading manual no cliente.
2. **Camadas** `app → components/hooks → services/store → lib`, dependência unidirecional, sem abstrações além do necessário.
3. **Zustand + `persist`** para a sacola — persistência em `localStorage` sem boilerplate de Context nem overhead de Redux.
4. **Sem React Query/SWR** — Vitrine/PDP buscam no servidor (cache nativo do Next.js já resolve isso); a sacola é estado local, não dado remoto.
5. **Cache Components** (`'use cache'` + `cacheLife()` + `cacheTag()`) isolado em `services/`; trade-off documentado sobre `notFound()` e status HTTP em rotas fora do `generateStaticParams`.
6. **Tailwind v4 CSS-first** + direção visual própria (paleta "moda urbana", tipografia Big Shoulders para display, etiqueta de preço como assinatura visual).
7. **Vitest+RTL** para unit/integration, **Playwright** para o caminho feliz completo.
8. **ESLint** (`eslint-config-next` + `jsx-a11y` + `tailwindcss`) + **Prettier** (`prettier-plugin-tailwindcss`) + `husky`/`lint-staged`.
9. **Analytics agnóstico de fornecedor** (`window.dataLayer`), trocar de provedor fica isolado em um único arquivo.
10. **Confidencialidade**: nome genérico de projeto, marca fictícia, brief do processo fora do controle de versão.

## Requisitos não funcionais

Critérios completos em [`docs/spec/nfr.md`](docs/spec/nfr.md).

- **Acessibilidade**: navegação 100% por teclado nas três telas, foco sempre visível, landmarks semânticos, `alt` real, `aria-live` para feedback assíncrono, skip link, contraste AA (achados e correções documentados na Fase 4 de `docs/plan.md`).
- **SEO**: Vitrine e PDP indexáveis com `generateMetadata` real por página; JSON-LD na PDP; `/sacola` é `noindex` (estado pessoal).
- **Responsividade**: funciona a partir de ~360px sem scroll horizontal indesejado; breakpoints padrão Tailwind, mobile-first.
- **Performance**: `next/image` em toda imagem de produto. Lighthouse real contra produção (performance/a11y/best-practices/seo): Vitrine 100/96/96/91, PDP 100/100/96/100, Sacola 100/100/96/**60** — o 60 é esperado, não um bug: a Sacola é `noindex` de propósito (estado pessoal), então o Lighthouse reprova `is-crawlable` corretamente. Core Web Vitals: LCP 1.0–1.7s, CLS 0, TBT ≤90ms nas três telas. Evidências (desktop + mobile, Vitrine e PDP) em [`docs/evidencias-de-performance/`](docs/evidencias-de-performance/).

## Testes

- **Unit/integration** (Vitest+RTL): 53 testes em 9 arquivos, **100% de cobertura** (statements/branches/functions/lines) via `npm run test:coverage` — lógica do store do carrinho, mapeamento de dados da DummyJSON, tracking de analytics, slug, e o fluxo completo da sacola (`QuantityStepper`, `CartLineItem`, `SacolaPage` — incluindo um teste de regressão para um bug real de timing de hidratação do `persist` encontrado durante o desenvolvimento).
- **E2E** (Playwright, `e2e/happy-path.spec.ts`): filtro de categoria → abrir produto → adicionar à sacola duas vezes (confere merge de quantidade, não duplicação) → conferir a matemática do subtotal → remover → estado vazio. Evidência de execução em [`docs/evidencias-de-performance/evidencia-e2e-playwright-ecommerce-case.pdf`](docs/evidencias-de-performance/evidencia-e2e-playwright-ecommerce-case.pdf).

## O que eu faria com mais tempo

Itens conscientemente adiados (não por esquecimento) — lista completa com justificativa em [`docs/plan.md`](docs/plan.md#itens-adiados-candidatos-a-o-que-eu-faria-com-mais-tempo):

- Monitoramento ponta a ponta (Vercel Analytics + Speed Insights, Sentry).
- CMS headless para catálogo/conteúdo, com `revalidateTag`/`revalidatePath` via webhook.
- A/B testing e feature flags (Vercel Flags SDK + Edge Config).
- Orçamento de performance automatizado no CI (Lighthouse CI).
- Design system documentado (Storybook + teste visual).

## Uso de IA

Este projeto foi construído com [Claude Code](https://claude.com/claude-code) usando **spec-driven development**: antes de cada tela, escrevemos os critérios de aceite em `docs/spec/`; a implementação e as decisões de arquitetura ficaram registradas em tempo real em `docs/decisions.md` e `docs/plan.md` (incluindo descobertas e bugs reais encontrados durante o desenvolvimento, não só o resultado final). Cada fase foi verificada manualmente (browser real via Playwright, `curl`, build de produção) antes de ser marcada como concluída.

Essa documentação viva em `docs/` não é um apêndice — é o changelog real do processo de desenvolvimento, incluindo os trade-offs que decidi aceitar e os que decidi não resolver agora.

## Deploy

Ao vivo na Vercel: **https://ecommerce-case-nextjs.vercel.app/**
