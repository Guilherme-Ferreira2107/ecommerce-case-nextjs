import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/store/cart.store";
import { CartLineItem } from "./CartLineItem";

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

describe("CartLineItem", () => {
  it("renders the title, unit price and line subtotal", () => {
    useCartStore.getState().addItem(product, 2);
    render(<CartLineItem item={useCartStore.getState().items[0]!} />);

    expect(screen.getByText("Camisa Básica")).toBeInTheDocument();
    expect(screen.getByText(/US\$\s*100,00\s*\/ unidade/)).toBeInTheDocument();
    expect(screen.getByText("US$ 200,00")).toBeInTheDocument();
  });

  it("increments the store quantity via the stepper", async () => {
    useCartStore.getState().addItem(product, 1);
    const user = userEvent.setup();
    render(<CartLineItem item={useCartStore.getState().items[0]!} />);

    await user.click(screen.getByRole("button", { name: /aumentar/i }));

    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
  });

  it("removes the item from the store and fires remove_from_cart on click", async () => {
    useCartStore.getState().addItem(product, 3);
    const user = userEvent.setup();
    render(<CartLineItem item={useCartStore.getState().items[0]!} />);

    await user.click(screen.getByRole("button", { name: /remover/i }));

    expect(useCartStore.getState().items).toEqual([]);
    expect(window.dataLayer).toContainEqual(
      expect.objectContaining({
        event: "remove_from_cart",
        value: 300,
      }),
    );
  });
});
