"use client";
import React from "react";
import Image from "next/image";
import { productType } from "@/Types";
import {
  ShoppingCart,
  ArrowLeft,
  ShieldCheck,
  Truck,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useCart } from "@/app/context/cartContext";

export default function ProductDetails({ product }: { product: productType }) {
  const { addToCart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-gray-500 hover:text-blue-500 hover:underline mb-8 transition-colors"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
          <Image
            src={product.image}
            alt={product.name_en}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-6">
            <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
              {product.name_en}
            </h1>
          </div>

          <div className="mb-8">
            <p className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>
            <p
              className={`mt-2 text-sm font-medium ${
                product.inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.inStock ? "● In Stock" : "○ Currently Unavailable"}
            </p>
          </div>

          <div className="border-t border-b py-6 mb-8 text-gray-600 leading-relaxed">
            <h3 className="text-sm font-bold uppercase text-gray-900 mb-2">
              Description
            </h3>
            <p>{product.description_en}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="flex-1 bg-black text-white h-14 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t pt-8">
            <div className="flex flex-col items-center text-center p-2">
              <Truck size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                Free Delivery
              </span>
              <span className="text-[10px] text-gray-500">
                Orders over $100
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-2">
              <RefreshCw size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                Easy Returns
              </span>
              <span className="text-[10px] text-gray-500">30-day window</span>
            </div>
            <div className="flex flex-col items-center text-center p-2">
              <ShieldCheck size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                Secure Payment
              </span>
              <span className="text-[10px] text-gray-500">SSL Encrypted</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
