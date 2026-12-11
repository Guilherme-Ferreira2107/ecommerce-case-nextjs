import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/lib/types";

interface AddItemInput {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
}

interface CartState {
  items: CartItem[];
  addItem: (input: AddItemInput, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (input, quantity = 1) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === input.productId,
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === input.productId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }

          return { items: [...state.items, { ...input, quantity }] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }
          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item,
            ),
          };
        }),

      clear: () => set({ items: [] }),
    }),
    { name: "veloura-cart" },
  ),
);

export function selectSubtotal(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function selectItemCount(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.quantity, 0);
}
