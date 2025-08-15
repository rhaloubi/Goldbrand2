import { type Product } from "~/types/product"; // Adjust path if needed

type FetchOptions = {
  category?: string;
  sortByCreatedAt?: boolean;
  limit?: number;
};

export async function fetchProducts(options: FetchOptions = {}): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }

    const data = await res.json();

    if (!data.success) {
      throw new Error("Failed to load products");
    }

    let products = data.data as Product[];

    if (options.category) {
      products = products.filter((p) => p.category === options.category);
    }

    if (options.sortByCreatedAt) {
      products = products.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    if (options.limit) {
      products = products.slice(0, options.limit);
    }

    return products;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}