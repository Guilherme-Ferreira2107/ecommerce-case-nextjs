import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/cart.store";
import SacolaPage from "./page";

const product = {
  productId: 1,
  title: "Camisa Básica",
  price: 100,
  thumbnail: "/thumb.jpg",
};

beforeEach(() => {
  useCartStore.getState().clear();
  window.dataLayer = [];
});

function viewCartEvents() {
  return (window.dataLayer ?? []).filter((e) => e.event === "view_cart");
}

describe("SacolaPage", () => {
  it("shows the empty state when there are no items", () => {
    render(<SacolaPage />);

    expect(screen.getByText("Sua sacola está vazia")).toBeInTheDocument();
    expect(viewCartEvents()).toHaveLength(0);
  });

  it("lists items and the subtotal when the cart already has items", () => {
    useCartStore.getState().addItem(product, 2);
    render(<SacolaPage />);

    expect(screen.getByText("Camisa Básica")).toBeInTheDocument();
    expect(screen.getAllByText("US$ 200,00")).not.toHaveLength(0);
  });

  it("fires view_cart exactly once, even if the store hydrates a tick after mount", () => {
    render(<SacolaPage />);
    expect(viewCartEvents()).toHaveLength(0);

    // simulates zustand persist's localStorage hydration landing after the initial render
    act(() => {
      useCartStore.getState().addItem(product, 2);
    });
    expect(viewCartEvents()).toHaveLength(1);

    act(() => {
      useCartStore.getState().updateQuantity(product.productId, 3);
    });
    expect(viewCartEvents()).toHaveLength(1);
  });

  it("returns to the empty state after removing the last item", async () => {
    useCartStore.getState().addItem(product, 1);
    const user = userEvent.setup();
    render(<SacolaPage />);

    await user.click(screen.getByRole("button", { name: /remover/i }));

    expect(screen.getByText("Sua sacola está vazia")).toBeInTheDocument();
  });

  it("clears every item and fires remove_from_cart per item on 'Esvaziar sacola'", async () => {
    useCartStore.getState().addItem(product, 2);
    useCartStore
      .getState()
      .addItem(
        { productId: 2, title: "Calça Jeans", price: 50, thumbnail: "/t2.jpg" },
        1,
      );
    const user = userEvent.setup();
    render(<SacolaPage />);

    await user.click(screen.getByRole("button", { name: /esvaziar sacola/i }));

    expect(useCartStore.getState().items).toEqual([]);
    expect(screen.getByText("Sua sacola está vazia")).toBeInTheDocument();
    expect(
      (window.dataLayer ?? []).filter((e) => e.event === "remove_from_cart"),
    ).toHaveLength(2);
  });
});
