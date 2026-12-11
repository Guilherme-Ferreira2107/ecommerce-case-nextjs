import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Price } from "./Price";

describe("Price", () => {
  it("renders a single price when there is no discount", () => {
    render(<Price price={100} discountedPrice={100} discountPercentage={0} />);

    expect(screen.getByText("US$ 100,00")).toBeInTheDocument();
  });

  it("renders the discounted price alongside the struck-through original price", () => {
    render(<Price price={100} discountedPrice={90} discountPercentage={10} />);

    expect(screen.getByText("US$ 90,00")).toBeInTheDocument();
    expect(screen.getByText("US$ 100,00")).toBeInTheDocument();
  });

  it("ignores a discountPercentage when the discounted price isn't actually lower", () => {
    render(<Price price={100} discountedPrice={100} discountPercentage={10} />);

    expect(screen.getAllByText("US$ 100,00")).toHaveLength(1);
  });

  it("renders the tag variant with only the final price when there is no discount", () => {
    render(
      <Price
        price={100}
        discountedPrice={100}
        discountPercentage={0}
        variant="tag"
      />,
    );

    expect(screen.getByText("US$ 100,00")).toBeInTheDocument();
  });

  it("renders the tag variant with the struck-through price when discounted", () => {
    render(
      <Price
        price={100}
        discountedPrice={90}
        discountPercentage={10}
        variant="tag"
      />,
    );

    expect(screen.getByText("US$ 90,00")).toBeInTheDocument();
    expect(screen.getByText("US$ 100,00")).toBeInTheDocument();
  });
});
