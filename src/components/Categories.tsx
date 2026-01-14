"use client";
import { Book, Cable, Home, Shirt, Tally4, Trophy, Venus } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";
const categories = [
  {
    slug: "all",
    icon: <Tally4 />,
  },
  {
    slug: "electronics",
    icon: <Cable />,
  },
  {
    slug: "apparel",
    icon: <Shirt />,
  },
  {
    slug: "home",
    icon: <Home />,
  },
  {
    slug: "beauty",
    icon: <Venus />,
  },
  {
    slug: "sports",
    icon: <Trophy />,
  },
  {
    slug: "books",
    icon: <Book />,
  },
];

export default function Categories() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const selectedCategory = searchParams.get("category") || "all";
  const params = new URLSearchParams(searchParams);
  function handleChange(value: string | null) {
    params.set("category", value || "all");
    router.push(`${pathName}?${params.toString()}`);
  }

  return (
    <div>
      <section className="py-8 w-full bg-white ">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 md:justify-center no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleChange(cat.slug)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-300 hover:text-white transition-all duration-300 group whitespace-nowrap ${
                  cat.slug === selectedCategory
                    ? "bg-gray-400 text-white"
                    : "bg-white"
                }`}
              >
                <span className="text-gray-500 group-hover:text-white transition-colors">
                  {cat.icon}
                </span>
                <span className="text-sm font-semibold capitalize">
                  {cat.slug}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
