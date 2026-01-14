import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-sky-900 text-white py-5 rounded-2xl mb-5 mx-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 md:gap-12 justify-around items-center">
        <div className="flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-2">
            <Image width={30} height={30} src="/logo.png" alt="logo" />
            <span className="text-lg font-semibold">E-Commerce</span>
          </Link>
          <p className="text-sm text-sky-200">© 2025 All rights reserved</p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-semibold mb-1">Pages</h4>
          <Link href="/" className="hover:underline text-sky-200">
            Home
          </Link>
          <Link href="/products" className="hover:underline text-sky-200">
            products
          </Link>
          <Link href="/cart" className="hover:underline text-sky-200">
            Cart
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-semibold mb-1">Company</h4>
          <Link href="/about" className="hover:underline text-sky-200">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
