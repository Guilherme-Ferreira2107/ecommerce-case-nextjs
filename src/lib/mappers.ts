import { translateCategory } from "./category-labels";
import type {
  Category,
  Product,
  ProductListResult,
  ProductReview,
} from "./types";

export interface RawCategory {
  slug: string;
  name: string;
  url: string;
}

export interface RawReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface RawProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  availabilityStatus: string;
  thumbnail: string;
  images: string[];
  reviews: RawReview[];
}

export interface RawProductListResponse {
  products: RawProduct[];
  total: number;
  skip: number;
  limit: number;
}

function toReview(raw: RawReview): ProductReview {
  return {
    rating: raw.rating,
    comment: raw.comment,
    date: raw.date,
    reviewerName: raw.reviewerName,
  };
}

export function toCategory(raw: RawCategory): Category {
  return { slug: raw.slug, name: translateCategory(raw.slug, raw.name) };
}

export function toProduct(raw: RawProduct): Product {
  const discountedPrice =
    Math.round(raw.price * (1 - raw.discountPercentage / 100) * 100) / 100;

  return {
    id: raw.id,
    title: raw.title,
    description: raw.description,
    category: {
      slug: raw.category,
      name: translateCategory(raw.category, raw.category),
    },
    brand: raw.brand,
    price: raw.price,
    discountPercentage: raw.discountPercentage,
    discountedPrice,
    rating: raw.rating,
    stock: raw.stock,
    availabilityStatus: raw.availabilityStatus,
    thumbnail: raw.thumbnail,
    images: raw.images,
    reviews: raw.reviews?.map(toReview) ?? [],
  };
}

export function toProductListResult(
  raw: RawProductListResponse,
): ProductListResult {
  return {
    products: raw.products.map((p) => toProduct(p)),
    total: raw.total,
    skip: raw.skip,
    limit: raw.limit,
  };
}
