import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/cart.store";
import {
  useCart,
  useCartActions,
  useCartItemCount,
  useCartItemQuantity,
} from "./useCart";

const product = {
  productId: 1,
  title: "Camisa Básica",
  price: 100,
  thumbnail: "/thumb.jpg",
};

beforeEach(() => {
  useCartStore.getState().clear();
});

describe("useCart", () => {
  it("exposes items, subtotal and itemCount derived from the store", () => {
    act(() => {
      useCartStore.getState().addItem(product, 2);
    });
    const { result } = renderHook(() => useCart());

    expect(result.current.items).toHaveLength(1);
    expect(result.current.subtotal).toBe(200);
    expect(result.current.itemCount).toBe(2);
  });

  it("exposes working addItem/removeItem/updateQuantity/clear actions", () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addItem(product, 1);
    });
    expect(useCartStore.getState().items).toHaveLength(1);

    act(() => {
      result.current.updateQuantity(product.productId, 5);
    });
    expect(useCartStore.getState().items[0]?.quantity).toBe(5);

    act(() => {
      result.current.removeItem(product.productId);
    });
    expect(useCartStore.getState().items).toHaveLength(0);

    act(() => {
      result.current.addItem(product, 1);
      result.current.clear();
    });
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

describe("useCartItemQuantity", () => {
  it("returns 0 when the product isn't in the cart", () => {
    const { result } = renderHook(() => useCartItemQuantity(product.productId));

    expect(result.current).toBe(0);
  });

  it("returns the quantity of a product already in the cart", () => {
    act(() => {
      useCartStore.getState().addItem(product, 3);
    });
    const { result } = renderHook(() => useCartItemQuantity(product.productId));

    expect(result.current).toBe(3);
  });
});

describe("useCartActions", () => {
  it("exposes only the cart actions", () => {
    const { result } = renderHook(() => useCartActions());

    act(() => {
      result.current.addItem(product, 1);
    });
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});

describe("useCartItemCount", () => {
  it("returns the total quantity across all items", () => {
    act(() => {
      useCartStore.getState().addItem(product, 2);
      useCartStore.getState().addItem({ ...product, productId: 2 }, 3);
    });
    const { result } = renderHook(() => useCartItemCount());

    expect(result.current).toBe(5);
  });
});
