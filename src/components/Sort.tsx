"use client";
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import React from "react";

export default function Sort() {
    const t = useTranslations("sort");
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();

  const currentSort = searchParams.get("sort") || "default";

  function handleSort(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value === "default") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    router.push(`${pathName}?${params.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium text-gray-500">{t("title")}</label>
      <select
        value={currentSort}
        onChange={(e) => handleSort(e.target.value)}
        className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none cursor-pointer hover:border-gray-400 transition-colors"
      >
        <option value="default">{t("newest")}</option>
        <option value="price-asc">{t("lowtohigh")}</option>
        <option value="price-desc">{t("hightolow")}</option>
      </select>
    </div>
  );
}
