import ProductList from "@/components/ProductList";
import Sort from "@/components/Sort";
import {
  getAllProducts,
  getProductsByCategory,
} from "@/services/productService";
import React from "react";

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ category: string; sort: string }>;
}) {
  const { category = "all", sort } = await searchParams;


  let products =
    category === "all"
      ? await getAllProducts()
      : await getProductsByCategory(category);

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
