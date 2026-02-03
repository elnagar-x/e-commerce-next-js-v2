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
import { useCart } from "@/app/[locale]/context/cartContext";
import { useLocale, useTranslations } from "next-intl";

export default function ProductDetails({ product }: { product: productType }) {
    const locale = useLocale(); // Returns 'en' or 'ar'
  
    // We dynamically pick the keys: name_en/name_ar and description_en/description_ar
    const productName = locale === "ar" ? product.name_ar : product.name_en;
    const productDesc = locale === "ar" ? product.description_ar : product.description_en;
  const { addToCart } = useCart();

  const t1 = useTranslations("products");
  const t2 = useTranslations("productDetails");

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-gray-500 hover:text-blue-500 hover:underline mb-8 transition-colors"
      >
        <ArrowLeft size={16} className="mr-2" />
        {t1("backToProducts")}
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
              {productName}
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
            <p>{productDesc}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="flex-1 bg-black text-white h-14 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg"
            >
              <ShoppingCart size={20} />
              {t2("addToCart")}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t pt-8">
            <div className="flex flex-col items-center text-center p-2">
              <Truck size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                {t2("freeDelivery")}
              </span>
              <span className="text-[10px] text-gray-500">
                {t2("ordersOver")}
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-2">
              <RefreshCw size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                {t2("easyReturns")}
              </span>
              <span className="text-[10px] text-gray-500">
                {t2("returnsWindow")}
              </span>
            </div>
            <div className="flex flex-col items-center text-center p-2">
              <ShieldCheck size={24} className="text-gray-400 mb-2" />
              <span className="text-xs font-bold text-gray-800">
                {t2("securePayment")}
              </span>
              <span className="text-[10px] text-gray-500">
                {t2("sslEncrypted")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
