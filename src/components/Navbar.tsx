import { Home } from "lucide-react";
import Image from "next/image";
// import Link from "next/link";
import React from "react";
import Searchbar from "./Searchbar";
import ShoppingCartIcon from "./ShoppingCartIcon";
import LocaleSwitcher from "./LocaleSwitcher";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function Navbar() {
  const t = useTranslations("category");

  return (
    <div className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-3">
      <Link href={"/"} className="flex items-center gap-2">
        <Image width={30} height={30} src={"/logo.png"} alt="logo" />
        <p className="text-lg font-semibold text-gray-800">E-Commerce</p>
      </Link>

      <div className="flex items-center gap-4">
        <LocaleSwitcher />

        <Link href={"/"} className="p-2 rounded ">
          <Home className="w-5 h-5 text-gray-700 hover:text-black transition" />
        </Link>
        <ShoppingCartIcon />
      </div>
    </div>
  );
}
