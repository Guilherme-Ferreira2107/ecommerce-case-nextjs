# Decisões técnicas e trade-offs

Registro curto, em formato ADR (contexto → decisão → consequência), das escolhas de arquitetura. Alimenta a seção "decisões técnicas e trade-offs" do README.

## 1. Next.js App Router (não Pages Router)

**Contexto:** o case permite escolher. **Decisão:** App Router com React Server Components. **Consequência:** fetch de dados roda no servidor para Vitrine/PDP sem estado de loading manual no cliente, `loading.tsx`/`error.tsx` cobrem boa parte do requisito de estados de interface nativamente; em troca, a fronteira server/client exige atenção (ver seção de camadas).

## 2. Camadas: `app → components/hooks → services/store → lib`

**Contexto:** precisávamos de testabilidade isolada e de um ponto único de acoplamento com a DummyJSON. **Decisão:** regra de dependência unidirecional — componentes nunca chamam `services/` direto; client components só falam com `hooks/`. **Consequência:** cada camada testa sem depender da de cima. **Trade-off consciente:** sem repository pattern/interfaces/DI — um único backend não justifica essa abstração (YAGNI).

## 3. Gerenciamento de estado da sacola: Zustand + `persist`

**Contexto:** carrinho precisa sobreviver a reload (requisito obrigatório). **Decisão:** Zustand com middleware `persist` (localStorage) em vez de Context+useReducer ou Redux. **Consequência:** persistência "de graça", sem boilerplate de Context, e sem overhead de Redux para um estado deste tamanho.

## 4. Sem React Query/SWR

**Contexto:** cache de dados remotos buscados no cliente. **Decisão:** não usar — Vitrine/PDP buscam no servidor (cache nativo do Next.js: memoização de request, Data Cache/Cache Components, Full Route Cache); a Sacola é estado local, não dado remoto, resolvido por `persist`. **Gatilho de reversão:** se o roadmap trouxer busca instantânea (autocomplete) ou infinite scroll client-driven, reavaliar.

## 5. Estratégia de renderização e cache (Next.js 16 Cache Components)

**Contexto:** o `create-next-app` desta versão (16.5.1) já inicializa o projeto com `cacheComponents: true` e `partialPrefetching: true` em `next.config.ts`. Confirmado na doc local (`node_modules/next/dist/docs/app/api-reference/directives/use-cache.md`, mais confiável que busca externa porque já casa com a versão instalada): com Cache Components, **fetch é dinâmico por padrão** — o cache passa a ser opt-in via a diretiva `'use cache'` (estabilizada na v16, antes experimental na v15). Funções/componentes com `'use cache'` não podem ler `searchParams`/`cookies()`/`headers()` diretamente; esses valores precisam ser resolvidos fora do escopo cacheado e passados como argumento.

**Decisão:** o cache fica isolado em `services/` (`products.service.ts`, `categories.service.ts`) — cada função de busca recebe `'use cache'` + `cacheLife()` (tempo) + `cacheTag()` (invalidação sob demanda, ex. `'products'`), e recebe `category`/`page`/`id` já resolvidos como argumentos primitivos. As páginas (`app/page.tsx`, `app/produto/[id]/page.tsx`) continuam dinâmicas onde precisam ler `searchParams`, mas delegam a busca cacheada para o service — isso é exatamente a função que a camada `services/` já tinha no desenho (ponto único que sabe como buscar dado), então Cache Components não muda a arquitetura, só onde a diretiva é colocada.

**Por quê não o modelo antigo (`fetch(..., { next: { revalidate } })`):** ainda funciona, mas lutar contra o default do scaffold (desligando `cacheComponents`) adicionaria complexidade sem ganho — é o modelo atual e estável do framework nesta versão.

**Trade-off descoberto na Fase 2 — `notFound()` e status HTTP:** na PDP, produtos com `id` fora do catálogo chamam `notFound()`, mas para ids fora do `generateStaticParams` isso roda _depois_ que o streaming da resposta já começou (o shell parcial, atrás do `loading.tsx`, já foi enviado com `200`). Resultado: a página 404 renderiza corretamente, mas o status HTTP da resposta continua `200`, não `404` — comportamento documentado do Cache Components (`node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md#status-codes`: "a request-time check inside the page runs after the shell is sent... so the status remains 200"). O próprio Next mitiga o impacto de SEO injetando `<meta name="robots" content="noindex">` automaticamente nessas respostas — confirmado via `curl` contra o dev server. Decisão: aceitar o trade-off (é o comportamento padrão do modelo que já adotamos) em vez de desabilitar streaming/Cache Components só para essa rota.

**Correção na Fase 7 — `title.template` na rota raiz não é sobre Cache Components:** a Fase 4 registrou (abaixo, e em `plan.md`) um suposto bug de PPR onde o `title.template` do layout raiz não chegava ao título da Vitrine, atribuído a `generateMetadata` depender de `searchParams`. Investigação mais funda (Lighthouse contra produção sinalizou `meta-description` ausente, o que levou a reabrir o caso) mostrou que a causa real é outra: `app/page.tsx` é o **mesmo segmento de rota** do `app/layout.tsx` raiz (ambos resolvem `/`), não um filho dele — e `title.template` só se aplica a segmentos **filhos**. Confirmado trocando a Vitrine para `export const metadata` 100% estático (sem `searchParams`, sem `generateMetadata`): o sufixo `· Veloura` continuou ausente, enquanto a PDP (`app/produto/[id]/page.tsx`, um segmento filho de verdade) sempre recebe o sufixo, mesmo em ids fora do `generateStaticParams`. Ou seja, nada a ver com Cache Components/PPR/dinamismo — é só que o template nunca alcança a própria rota raiz. Correção: o título completo (`Vitrine · Veloura`) é montado manualmente na Vitrine; a nota equivalente na Fase 4 do `plan.md` fica como registro do diagnóstico errado original, com esta correção linkada.

## 6. Styling: Tailwind CSS v4 (CSS-first, sem `tailwind.config.ts`)

**Contexto:** o scaffold já vem com Tailwind v4, que configura tudo via `@import "tailwindcss"` em `globals.css` (sem arquivo de config JS/TS). **Decisão:** tokens de marca (cores, nome fictício) ficam em `src/lib/brand.ts` (valor) + `@theme` no CSS (apresentação), em vez de recriar um `tailwind.config.ts` que a v4 não exige. **Consequência:** menos um arquivo de configuração para manter.

**Direção visual (passe de design da Fase 1):** em vez da dupla genérica "cinza neutro + um azul de SaaS", a paleta parte do universo da própria marca — uma loja de moda urbana. `ink` (quase-preto azulado), `canvas`/`surface-muted` (tom cru de algodão/lona, não o bege-creme clichê), `brand` (azul-jeans profundo, não laranja-terracota) e `chalk` (amarelo giz-de-alfaiate, usado só no selo de preço). Tipografia: **Big Shoulders** (condensada/alta, estilo sinalização urbana) só para display (wordmark e títulos), corpo do texto fica na stack do sistema (`font-sans` padrão) — carrega personalidade sem pagar o peso de uma segunda fonte em todo o texto corrido. **Assinatura visual:** o preço aparece como uma etiqueta de roupa (`hang-tag` em `globals.css`) — cantos levemente rotacionados e um "furo" de ilhós — reaproveitando o vocabulário real de uma etiqueta de confecção, não um badge genérico. Dark mode continua fora de escopo (decisão já registrada acima), e esse visual assume um único mundo de luz de propósito. Nomes de categoria da DummyJSON (em inglês) são traduzidos em `lib/category-labels.ts` para manter a voz em português consistente.

## 7. Testes: Vitest + React Testing Library, Playwright para E2E

**Contexto:** performance e integração nativa com o ecossistema Vite/Next atual. **Decisão:** Vitest+RTL para unit/integration da sacola; Playwright para o caminho feliz completo. **Nota de setup:** `vite-tsconfig-paths` foi avaliado e removido — o Vite atual já resolve `tsconfig.json#paths` nativamente via `resolve.tsconfigPaths: true`, uma dependência a menos.

## 8. Lint/format

**Contexto:** `eslint-config-next` já inclui `eslint-plugin-jsx-a11y` (não precisa instalar separado — crítico para o requisito de acessibilidade). **Decisão adicional:** `eslint-plugin-tailwindcss` (v4.4.0, com suporte a Tailwind v4 confirmado via `peerDependencies` antes de instalar) + `prettier-plugin-tailwindcss` para ordenação automática de classes. `husky`+`lint-staged` garantem que isso roda sem depender de lembrete manual. TypeScript com `noUncheckedIndexedAccess` ativado.

**Ajuste feito na Fase 1:** desligamos a regra `tailwindcss/classnames-order` do plugin ESLint — ela não resolve corretamente os tokens customizados do `@theme` (`text-ink`, `bg-brand`, etc.) e entra em conflito com a ordenação que o `prettier-plugin-tailwindcss` já aplica. Mantivemos as demais regras do plugin (classe inválida, classe contraditória), só a ordenação ficou exclusivamente com o Prettier.

## 9. Rastreamento de eventos (marketing)

**Contexto:** time de marketing precisa de dados de funil sem reinstrumentação futura. **Decisão:** camada própria em `src/lib/analytics/` (catálogo de eventos tipado + `track()` que empilha em `window.dataLayer`, padrão GTM/GA4), chamada só a partir de `hooks/`. Troca de provedor real fica isolada em `track.ts`.

## 10. Confidencialidade

**Contexto:** repositório será público. **Decisão:** nome genérico do projeto (`ecommerce-case`), marca fictícia (`Veloura`) centralizada em `src/lib/brand.ts`, `instruções.md` (brief do processo) fora do controle de versão. Varredura final de confidencialidade antes da entrega (Fase 7 do `plan.md`).
