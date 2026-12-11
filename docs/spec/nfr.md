# Spec — Requisitos não funcionais

Transversais às três telas (Vitrine, PDP, Sacola).

## Acessibilidade

- Navegação completa por teclado nas três telas (sem mouse): todo elemento interativo alcançável via `Tab`, com ordem lógica.
- Foco sempre visível (`focus-visible`), nunca suprimido com `outline: none` sem substituto.
- Leitor de tela: landmarks semânticos (`header`, `main`, `nav`), `alt` real nas imagens de produto (não vazio), `aria-live` para feedback assíncrono (adicionar à sacola), labels em todo input/stepper.
- Skip link para o conteúdo principal no layout raiz.
- Contraste mínimo AA nas cores de marca.

## SEO

- Vitrine e PDP indexáveis — nada de `noindex` sem motivo; `generateMetadata` com título e descrição reais por página.
- JSON-LD `schema.org/Product` na PDP.
- Sacola **não** precisa ser indexável (estado pessoal/sessão) — pode ser `noindex`.

## Responsividade

- Funciona de ~360px (mobile pequeno) até desktop wide, sem scroll horizontal indesejado.
- Breakpoints padrão do Tailwind v4 (`sm/md/lg/xl`), mobile-first.

## Performance

- Medição real (Lighthouse/PageSpeed Insights) contra o deploy da Vercel na Fase 7, não contra `localhost`.
- `next/image` para toda imagem de produto (otimização automática, `sizes` correto por breakpoint).

## Confidencialidade

- Nenhuma menção a nome de empresa/processo seletivo em código, commits, README, nome/descrição do repositório ou UI.
