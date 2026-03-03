import type { Product } from "../types/product";

const BASE_URL = "https://dummyjson.com/products";

interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export const searchProducts = async (
  query: string,
  limit = 6,
  skip = 0
): Promise<ProductResponse> => {
  const res = await fetch(
    `${BASE_URL}/search?q=${query}&limit=${limit}&skip=${skip}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
};