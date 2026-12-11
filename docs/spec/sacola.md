# Spec — Sacola

Requisito do case: "adicionar, remover e alterar quantidade; subtotal calculado; estado mantido ao recarregar a página."

## Critérios de aceite

1. `/sacola` lista os itens adicionados: thumbnail, nome, preço unitário, quantidade, subtotal da linha.
2. Alterar quantidade (stepper +/-, ou input numérico) recalcula o subtotal da linha e o total da sacola imediatamente.
3. Remover item tira a linha da lista e recalcula o total; remover o último item mostra o estado vazio (não uma lista vazia "quebrada").
4. Subtotal geral (soma de `price * quantity` de todos os itens) sempre visível no topo/rodapé da sacola.
5. Estado persiste em `localStorage` (via Zustand `persist`) — recarregar a página mantém os itens e quantidades.
6. Botão "Adicionar à sacola" da PDP incrementa quantidade se o produto já estiver na sacola, em vez de duplicar a linha.
7. Toda a interação (stepper, remover) é operável por teclado, com `label`/`aria-label` nos controles de quantidade.
8. Instrumentação: `add_to_cart` e `remove_from_cart` nas respectivas actions do store; `view_cart` ao montar `/sacola`.

## Store (`src/store/cart.store.ts`)

- Actions: `addItem(product, quantity?)`, `removeItem(productId)`, `updateQuantity(productId, quantity)`, `clear()`.
- Seletores derivados: `subtotal`, `itemCount`.
- `updateQuantity` com `quantity <= 0` remove o item (mesmo caminho que `removeItem`, sem duplicar lógica).
