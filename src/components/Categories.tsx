"use client";
import React from "react";
import { Book, Cable, Home, Shirt, Tally4, Trophy, Venus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
// Use the i18n routing to keep the /en or /ar prefix when navigating
import { useRouter, usePathname } from "@/i18n/routing";

const categories = [
  { slug: "all", icon: <Tally4 /> },
  { slug: "electronics", icon: <Cable /> },
  { slug: "apparel", icon: <Shirt /> },
  { slug: "home", icon: <Home /> },
  { slug: "beauty", icon: <Venus /> },
  { slug: "sports", icon: <Trophy /> },
  { slug: "books", icon: <Book /> },
];

export default function Categories() {
  // 1. Initialize translation hook for the "category" object in your messages
  const t = useTranslations("category");

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const selectedCategory = searchParams.get("category") || "all";

  function handleChange(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value === "all") {
      params.delete("category"); // Clean URL if 'all' is selected
    } else {
      params.set("category", value);
    }
    // router.push here automatically keeps the current locale prefix
    router.push(`${pathName}?${params.toString()}`);
  }

  return (
    <section className="py-8 w-full bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 md:justify-center no-scrollbar">
          {categories.map((cat) => {
            const isActive = cat.slug === selectedCategory;

            return (
              <button
                key={cat.slug}
                onClick={() => handleChange(cat.slug)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 group whitespace-nowrap ${
                  isActive
                    ? "bg-gray-800 text-white border-gray-800"
                    : "bg-white border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <span
                  className={`${isActive ? "text-white" : "text-gray-400"} group-hover:text-inherit transition-colors`}
                >
                  {cat.icon}
                </span>
                <span className="text-sm font-semibold">
                  {/* 2. Use the slug as the key for your translation */}
                  {t(cat.slug)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
