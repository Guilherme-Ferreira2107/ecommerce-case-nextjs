# Plano de rastreamento de eventos

Catálogo de eventos disparados pelo site, pensado para o time de marketing plugar GTM/GA4 (ou qualquer tag manager que leia `window.dataLayer`) sem precisar de reinstrumentação. Tipos em `src/lib/analytics/events.ts`; implementação do push em `src/lib/analytics/track.ts`; ver ADR #9 em `decisions.md`.

| Evento             | Gatilho                                                                       | Parâmetros                                                                | Mapeamento GA4                                                                                                    |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `view_item_list`   | Vitrine renderiza uma página de produtos (a cada mudança de categoria/página) | `items[]` (`item_id`, `item_name`, `category`, `price`), `category?`      | [`view_item_list`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#view_item_list)     |
| `select_item`      | Clique num `ProductCard` da Vitrine, antes de navegar para a PDP              | `item` (`item_id`, `item_name`, `category`, `price`)                      | [`select_item`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#select_item)           |
| `view_item`        | PDP monta (`ViewItemTracker`)                                                 | `item` (`item_id`, `item_name`, `category`, `price`)                      | [`view_item`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#view_item)               |
| `add_to_cart`      | Clique em "Adicionar à sacola" na PDP                                         | `item` (`item_id`, `item_name`, `category`, `price`, `quantity`), `value` | [`add_to_cart`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#add_to_cart)           |
| `remove_from_cart` | Clique em "Remover" numa linha da Sacola                                      | `item` (`item_id`, `item_name`, `price`, `quantity`), `value`             | [`remove_from_cart`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#remove_from_cart) |
| `view_cart`        | `/sacola` monta com ao menos 1 item                                           | `items[]` (`item_id`, `item_name`, `price`, `quantity`), `value`          | [`view_cart`](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce#view_cart)               |

**Nota:** `item.category` é opcional no tipo (`BaseItem` em `events.ts`) porque `CartItem` (store do carrinho) não guarda a categoria do produto — só o necessário pra renderizar a sacola e calcular o subtotal. Os eventos disparados a partir da PDP/Vitrine (que têm o `Product` completo) sempre a preenchem; os disparados a partir da Sacola, não.

**Troca de provedor real** (GA4 via `gtag.js`, Segment, etc.) fica isolada em `src/lib/analytics/track.ts` — nenhum outro arquivo muda.
