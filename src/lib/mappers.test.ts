import { describe, expect, it } from "vitest";
import { toProduct, type RawProduct } from "./mappers";

const rawProduct: RawProduct = {
  id: 1,
  title: "Camisa Básica",
  description: "Camisa de algodão.",
  category: "mens-shirts",
  brand: "Veloura",
  price: 100,
  discountPercentage: 10,
  rating: 4.5,
  stock: 20,
  availabilityStatus: "In Stock",
  thumbnail: "thumb.jpg",
  images: ["thumb.jpg"],
  reviews: [],
};

describe("toProduct", () => {
  it("maps raw DummyJSON fields to the domain Product shape", () => {
    const product = toProduct(rawProduct);

    expect(product.id).toBe(1);
    expect(product.category).toEqual({
      slug: "mens-shirts",
      name: "Camisas Masculinas",
    });
  });

  it("computes the discounted price from price and discountPercentage", () => {
    const product = toProduct(rawProduct);

    expect(product.discountedPrice).toBe(90);
  });

  it("falls back to the raw category slug when there is no translation", () => {
    const product = toProduct({ ...rawProduct, category: "totally-unmapped" });

    expect(product.category).toEqual({
      slug: "totally-unmapped",
      name: "totally-unmapped",
    });
  });
});
