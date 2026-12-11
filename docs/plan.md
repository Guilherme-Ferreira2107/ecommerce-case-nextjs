# Plano de fases

Checklist vivo. Cada fase: ler spec relevante em `docs/spec/` → implementar → verificar (testes + checagem manual) → marcar concluída. Itens conscientemente adiados ficam anotados aqui para a seção "o que faria com mais tempo" do README.

- [x] **Fase 0 — Scaffold**: Next.js 16 (App Router, TS, Tailwind v4), estrutura de pastas, toolchain (ESLint+jsx-a11y+tailwindcss, Prettier+tailwind plugin, husky+lint-staged, `noUncheckedIndexedAccess`), Vitest+RTL, Playwright, `lib/types.ts` + `dummyjson-client.ts` + `mappers.ts` + `brand.ts` + `analytics/`, skill `.claude/skills/case-phase`, git init.
- [x] **Fase 1 — Vitrine**: `services/products.service.ts`/`categories.service.ts` com `'use cache'` + `cacheLife()` + `cacheTag('products')` (argumentos primitivos, não `searchParams` direto — ver ADR #5); `app/page.tsx` lê `searchParams` (categoria+página) e chama o service; grid responsivo, filtro na URL, paginação na URL, estados loading/empty/error, a11y de teclado, instrumentação `view_item_list`/`select_item`. Descoberta na implementação: `useSearchParams()` em Client Component também precisa de `<Suspense>` próprio sob Cache Components (não só runtime APIs do servidor) — por isso a `CategoryFilterBar` ganhou sua própria boundary, separada da do grid.
- [x] **Fase 2 — PDP**: `getProduct(id)` no service com `'use cache'`, reusado por `generateMetadata` e pela página (mesma cache entry); `generateStaticParams` para os produtos mais relevantes; galeria, botão "Adicionar à sacola", JSON-LD, estados de erro/loading, instrumentação `view_item`/`add_to_cart`. **Ajuste de ordem:** o botão "Adicionar à sacola" precisa de um store de verdade pra não ser decorativo, então `store/cart.store.ts` (Zustand+persist) e `hooks/useCart.ts` nascem aqui, não na Fase 3 — a Fase 3 passa a ser só a UI da tela `/sacola` consumindo esse store já pronto. Descoberta na implementação: para `id`s fora do `generateStaticParams`, `notFound()` roda depois que o streaming já começou, então a resposta sai com status `200` (não `404`) — comportamento documentado do Cache Components; Next mitiga com `<meta name="robots" content="noindex">` automático (verificado via `curl`). Ver ADR #5 em `decisions.md`.
- [ ] **Fase 3 — Sacola**: UI da tela `/sacola` (lista, alterar quantidade, remover, subtotal, estado vazio) consumindo `store/cart.store.ts` (criado na Fase 2), instrumentação `remove_from_cart`/`view_cart` + `docs/tracking-plan.md`.
- [ ] **Fase 4 — Passe transversal de a11y/responsividade**: checagem manual com teclado e leitor de tela nas três telas, breakpoints reais mobile/desktop.
- [ ] **Fase 5 — Testes**: unit/integration (Vitest+RTL) do fluxo da sacola; E2E (Playwright) do caminho feliz vitrine → PDP → sacola.
- [ ] **Fase 6 — README**: como rodar, decisões/trade-offs (a partir de `decisions.md`), roadmap (a partir de `docs/decisions.md` + ideias futuras), uso de IA, link de deploy.
- [ ] **Fase 7 — Deploy & confidencialidade**: repo público no GitHub, deploy Vercel, Web Vitals reais, varredura final de confidencialidade. **Pede confirmação explícita do usuário antes de criar recursos públicos.**

## Itens adiados (candidatos a "o que eu faria com mais tempo")

- Monitoramento ponta a ponta (Vercel Analytics + Speed Insights, Sentry).
- CMS headless para catálogo/conteúdo com `revalidateTag`/`revalidatePath` via webhook.
- A/B testing e feature flags (Vercel Flags SDK + Edge Config).
- Orçamento de performance automatizado no CI (Lighthouse CI).
- Design system documentado (Storybook + teste visual).
