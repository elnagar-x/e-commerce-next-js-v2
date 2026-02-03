"use client";
import { useCart } from "@/app/[locale]/context/cartContext";
import { Link } from "@/i18n/routing";
import { ShoppingCart } from "lucide-react";
// import Link from "next/link";
import React from "react";

export default function ShoppingCartIcon() {
  const { cart } = useCart();

  return (
    <Link href="/cart" className="relative inline-flex">
      <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer hover:text-black transition" />

      <span
        className="absolute -top-2 -right-2 flex items-center justify-center 
        w-4 h-4 rounded-full bg-yellow-400 text-[10px] font-bold text-black"
      >
        {cart.length}
      </span>
    </Link>
  );
}
