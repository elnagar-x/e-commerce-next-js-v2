import { productType } from "@/Types";

// 1. Update URL to point to your new internal Next.js API
// Note: Ensure your app is running on port 3000 (default)
// const BASE_URL = "http://localhost:3000/api/products";
const BASE_URL = "http://127.0.0.1:3000/api/products";

// Helper to get fresh data
async function fetchData(): Promise<productType[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

// --- Public Functions ---

// Fetch all products
export async function getAllProducts(): Promise<productType[]> {
  // Directly return the data from the API
  return await fetchData();
}

// Fetch sample products (Limit to 9)
export async function getSampleProducts(): Promise<productType[]> {
  const allProducts = await fetchData();
  // We use .slice() here because the basic API doesn't support ?_limit=9 anymore
  return allProducts.slice(0, 9);
}

// Fetch one product by ID
export async function getProductById(id: string): Promise<productType> {
  const allProducts = await fetchData();

  // We use .find() here to locate the specific product from the list
  // Note: We convert product.id to string to ensure type safety matching the param
  const product = allProducts.find((p: any) => String(p.id) === id);

  if (!product) {
    throw new Error(`Product with ID ${id} not found`);
  }

  return product;
}

// Fetch products by category
export async function getProductsByCategory(
  category: string,
): Promise<productType[]> {
  const allProducts = await fetchData();

  // We use .filter() here because the API doesn't automatically support ?category=
  const filteredProducts = allProducts.filter(
    (p: any) => p.category === category,
  );

  if (filteredProducts.length === 0) {
    // Optional: decided if empty category should throw error or return empty array.
    // Returning empty array is usually safer for UI.
    // throw new Error(`Products with category "${category}" not found`);
  }

  return filteredProducts;
}
