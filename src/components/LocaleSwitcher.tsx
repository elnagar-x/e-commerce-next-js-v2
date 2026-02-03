"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTransition } from "react";

export default function LocaleSwitcher() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale();

  const toggleLanguage = () => {
    const nextLocale = activeLocale === "en" ? "ar" : "en";

    startTransition(() => {
      // router.replace handles the language prefix automatically!
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <button
      onClick={toggleLanguage}
      disabled={isPending}
      className="bg-sky-700 text-white px-3 py-1 border rounded hover:bg-sky-500 transition-colors"
    >
      {isPending ? "..." : activeLocale === "en" ? "العربية" : "English"}
    </button>
  );
}
