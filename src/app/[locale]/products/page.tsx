import ProductList from "@/components/ProductList";
import Sort from "@/components/Sort";
import {
  getAllProducts,
  getProductsByCategory,
} from "@/services/productService";
import { Metadata } from "next";
import React from "react";

// Define the Props type properly
type Props = {
  searchParams: Promise<{ category?: string; sort?: string }>;
};

// ADDED: Dynamic Metadata for SEO
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { category = "all" } = await searchParams;
  const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${displayCategory} Products | My Store`,
    description: `Browse our collection of ${displayCategory} products at the best prices.`,
  };
}

export default async function Page({ searchParams }: Props) {
  // Awaiting searchParams (Perfectly done in your original!)
  const { category = "all", sort } = await searchParams;

  let products =
    category === "all"
      ? await getAllProducts()
      : await getProductsByCategory(category);

  // Sorting logic (Keep this as is, it's solid)
  if (sort === "price-asc") {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    products = [...products].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="container mx-auto px-4">
      <div className="flex justify-end pt-6">
        <Sort />
      </div>

      <ProductList category={category} params="products" products={products} />
    </div>
  );
}
