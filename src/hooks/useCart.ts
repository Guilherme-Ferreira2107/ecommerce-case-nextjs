"use client";

import {
  selectItemCount,
  selectSubtotal,
  useCartStore,
} from "@/store/cart.store";

/** Única ponte entre componentes client e o store do carrinho (ver docs/decisions.md item 2). */
export function useCart() {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clear = useCartStore((state) => state.clear);
  const subtotal = useCartStore(selectSubtotal);
  const itemCount = useCartStore(selectItemCount);

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clear,
    subtotal,
    itemCount,
  };
}

/** Quantidade de um produto específico na sacola (0 se ausente) — usado pelo card da vitrine. */
export function useCartItemQuantity(productId: number): number {
  return useCartStore(
    (state) =>
      state.items.find((item) => item.productId === productId)?.quantity ?? 0,
  );
}
