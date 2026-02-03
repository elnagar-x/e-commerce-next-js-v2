"use client";
import { useCart } from "@/app/[locale]/context/cartContext";
// import { useCart } from "@/app/context/cartContext";
import { productType } from "@/Types";
import { ShoppingCart } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ProductCard({ product }: { product: productType }) {
  const t = useTranslations("");
  const locale = useLocale(); // Returns 'en' or 'ar'

  // We dynamically pick the keys: name_en/name_ar and description_en/description_ar
  const productName = locale === "ar" ? product.name_ar : product.name_en;
  const productDesc = locale === "ar" ? product.description_ar : product.description_en;

  const { addToCart } = useCart();
  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-all duration-300 w-full sm:w-75 h-96">
      <Link
        className="relative w-full h-52 overflow-hidden"
        href={`/products/${product.id}`}
      >
        <Image
          src={product.image}
          alt={product.name_en}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <span
            className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md backdrop-blur-md ${
              product.inStock
                ? "bg-green-500/80 text-white"
                : "bg-red-500/80 text-white"
            }`}
          >
            {product.inStock ? t("products.inStock") : t("products.outOfStock")}
          </span>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
            {product.category}
          </span>
          <h3 className="text-lg font-bold text-gray-600 line-clamp-1 group-hover:text-gray-800 transition-colors">
            {productName}
          </h3>
        </div>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{productDesc}</p>

        <div className="mt-auto flex items-center justify-between border-t pt-4">
          <div>
            <span className="text-xs text-gray-400 block">Price</span>
            <span className="text-xl font-extrabold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            className="bg-gray-500 text-white p-2 rounded-lg hover:bg-gray-800 transition-colors"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
}
