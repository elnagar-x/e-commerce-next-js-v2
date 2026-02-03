import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import React from "react";

// 1. Generate Dynamic Metadata (Translated)
export async function generateMetadata({ params: { locale } }) {
  const t = await getTranslations({ locale, namespace: "metaData" });

  return {
    title: t("metaTitle"), // Make sure to add "metaTitle" to your JSON
    description: t("description"),
  };
}

export default function AboutPage() {
  // 2. useTranslations works directly in Server Components
  const t = useTranslations("aboutPage");

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">{t("title")}</h1>

      <section className="mb-10">
        <p className="text-gray-700 leading-relaxed">{t("description")}</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">{t("sitemapTitle")}</h2>

        <ul className="space-y-2 text-blue-600">
          <li>
            <Link href="/" className="hover:underline">
              {t("sitemapLinks.home")}
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:underline">
              {t("sitemapLinks.products")}
            </Link>
          </li>
          <li>
            <Link href="/cart" className="hover:underline">
              {t("sitemapLinks.cart")}
            </Link>
          </li>
          <li>
            <Link href="/login" className="hover:underline">
              {t("sitemapLinks.login")}
            </Link>
          </li>
          <li>
            <Link href="/signup" className="hover:underline">
              {t("sitemapLinks.signup")}
            </Link>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t("locationTitle")}</h2>

        <p className="text-gray-700 mb-4">{t("locationDescription")}</p>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-medium">{t("locationDetails.storeName")}</p>
          <p>{t("locationDetails.address")}</p>
          <p>{t("locationDetails.email")}</p>
          <p>{t("locationDetails.phone")}</p>
        </div>
      </section>
    </main>
  );
}
