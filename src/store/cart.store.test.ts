import { beforeEach, describe, expect, it } from "vitest";
import { selectItemCount, selectSubtotal, useCartStore } from "./cart.store";

const product = {
  productId: 1,
  title: "Camisa Básica",
  price: 100,
  thumbnail: "thumb.jpg",
};

beforeEach(() => {
  useCartStore.getState().clear();
});

describe("cart store", () => {
  it("adds a new item with the given quantity", () => {
    useCartStore.getState().addItem(product, 2);

    expect(useCartStore.getState().items).toEqual([
      { ...product, quantity: 2 },
    ]);
  });

  it("increments the quantity instead of duplicating when the item already exists", () => {
    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(product, 3);

    expect(useCartStore.getState().items).toEqual([
      { ...product, quantity: 4 },
    ]);
  });

  it("only adjusts the matching item's quantity, leaving the others untouched", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().addItem({ ...product, productId: 2 }, 1);
    useCartStore.getState().addItem({ ...product, productId: 2 }, 3);

    expect(useCartStore.getState().items).toEqual([
      { ...product, quantity: 1 },
      { ...product, productId: 2, quantity: 4 },
    ]);
  });

  it("updates the quantity of an existing item", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().updateQuantity(product.productId, 5);

    expect(useCartStore.getState().items[0]?.quantity).toBe(5);
  });

  it("only updates the matching item's quantity, leaving the others untouched", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().addItem({ ...product, productId: 2 }, 1);
    useCartStore.getState().updateQuantity(product.productId, 5);

    expect(useCartStore.getState().items).toEqual([
      { ...product, quantity: 5 },
      { ...product, productId: 2, quantity: 1 },
    ]);
  });

  it("removes the item when updateQuantity receives zero or less", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().updateQuantity(product.productId, 0);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it("removes an item via removeItem", () => {
    useCartStore.getState().addItem(product, 1);
    useCartStore.getState().removeItem(product.productId);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it("derives subtotal and itemCount from the items", () => {
    useCartStore.getState().addItem(product, 2);
    useCartStore.getState().addItem({ ...product, productId: 2, price: 50 }, 1);

    expect(selectSubtotal(useCartStore.getState())).toBe(250);
    expect(selectItemCount(useCartStore.getState())).toBe(3);
  });
});
