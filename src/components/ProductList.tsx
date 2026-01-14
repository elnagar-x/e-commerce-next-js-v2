import React from "react";
import ProductCard from "./ProductCard";
import Categories from "./Categories";
import { productType } from "@/Types";

export default async function ProductList({
  category,
  params,
  products,
}: {
  category: string;
  params: "homepage" | "products";
  products: productType[];
}) {
  console.log(category);
  return (
    <div className="container mx-auto p-6">
      <Categories />
      <div className="flex flex-wrap justify-center gap-8">
        {products?.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
