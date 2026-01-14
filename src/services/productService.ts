import { productType } from "@/Types";

const BASE_URL = "http://localhost:4000/products";

//fetch all products
export async function getAllProducts(): Promise<productType[]> {
  const response = await fetch(`${BASE_URL}`, {
    cache: "no-store", 
  });

  if (!response.ok) {
    throw new Error("Failed to fetch all products");
  }

  return response.json();
}
//fetch sample products
export async function getSampleProducts(): Promise<productType[]> {
  const response = await fetch(`${BASE_URL}?_limit=9`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch all products");
  }

  return response.json();
}

//fetch one product
export async function getProductById(id: string): Promise<productType> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Product with ID ${id} not found`);
  }

  return response.json();
}

// fetch products by category
export async function getProductsByCategory(
  category: string
): Promise<productType[]> {
  const response = await fetch(`${BASE_URL}?category=${category}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Products with category "${category}" not found`);
  }

  return response.json();
}
