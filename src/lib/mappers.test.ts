import { describe, expect, it } from "vitest";
import {
  toCategory,
  toProduct,
  toProductListResult,
  type RawCategory,
  type RawProduct,
} from "./mappers";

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

  it("maps reviews, dropping the reviewerEmail field", () => {
    const product = toProduct({
      ...rawProduct,
      reviews: [
        {
          rating: 5,
          comment: "Ótimo produto",
          date: "2024-01-01",
          reviewerName: "Ana",
          reviewerEmail: "ana@example.com",
        },
      ],
    });

    expect(product.reviews).toEqual([
      {
        rating: 5,
        comment: "Ótimo produto",
        date: "2024-01-01",
        reviewerName: "Ana",
      },
    ]);
  });

  it("defaults reviews to an empty array when absent", () => {
    const { reviews, ...withoutReviews } = rawProduct;
    void reviews;
    const product = toProduct(withoutReviews as RawProduct);

    expect(product.reviews).toEqual([]);
  });
});

describe("toCategory", () => {
  it("translates a known category slug", () => {
    const raw: RawCategory = {
      slug: "mens-shirts",
      name: "mens-shirts",
      url: "https://dummyjson.com/products/category/mens-shirts",
    };

    expect(toCategory(raw)).toEqual({
      slug: "mens-shirts",
      name: "Camisas Masculinas",
    });
  });

  it("falls back to the raw name when there is no translation", () => {
    const raw: RawCategory = {
      slug: "totally-unmapped",
      name: "Totally Unmapped",
      url: "https://dummyjson.com/products/category/totally-unmapped",
    };

    expect(toCategory(raw)).toEqual({
      slug: "totally-unmapped",
      name: "Totally Unmapped",
    });
  });
});

describe("toProductListResult", () => {
  it("maps the product list and preserves pagination fields", () => {
    const result = toProductListResult({
      products: [rawProduct],
      total: 1,
      skip: 0,
      limit: 10,
    });

    expect(result.total).toBe(1);
    expect(result.skip).toBe(0);
    expect(result.limit).toBe(10);
    expect(result.products).toHaveLength(1);
    expect(result.products[0]?.id).toBe(1);
  });
});
