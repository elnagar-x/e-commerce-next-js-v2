import { productType } from "@/Types";




const BASE_URL = "http:


async function fetchData(): Promise<productType[]> {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}



// Fetch all products
export async function getAllProducts(): Promise<productType[]> {
  
  return await fetchData();
}

// Fetch sample products (Limit to 9)
export async function getSampleProducts(): Promise<productType[]> {
  const allProducts = await fetchData();
  
  return allProducts.slice(0, 9);
}

// Fetch one product by ID
export async function getProductById(id: string): Promise<productType> {
  const allProducts = await fetchData();

  
  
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

  
  const filteredProducts = allProducts.filter(
    (p: any) => p.category === category,
  );

  if (filteredProducts.length === 0) {
    
    
    
  }

  return filteredProducts;
}
