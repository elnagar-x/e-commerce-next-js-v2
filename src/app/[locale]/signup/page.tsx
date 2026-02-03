"use client";
import { useAuth } from "@/app/[locale]/context/AuthContext";
// import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "@/i18n/routing";

export default function SignupPage() {
  const t = useTranslations("signupPage");

  const { signup } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(formData);
      router.push("/products"); 
    } catch (err) {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-sm border w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-sky-900">
          {t("sigupTitle")}
        </h1>
        <div className="space-y-4">
          <input
            type="text"
            placeholder={t("fields.name")}
            required
            className="w-full p-3 border rounded-lg outline-none focus:border-sky-500"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder={t("fields.email")}
            required
            className="w-full p-3 border rounded-lg outline-none focus:border-sky-500"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder={t("fields.password")}
            required
            className="w-full p-3 border rounded-lg outline-none focus:border-sky-500"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          <button className="w-full bg-sky-900 text-white p-3 rounded-lg font-bold hover:bg-sky-800 transition">
            {t("buttons.submit")}
          </button>
        </div>
        <p className="mt-4 text-center text-sm text-gray-600">
          {t("footer.haveAccount")}
          <Link
            href="/login"
            className="text-sky-600 font-bold hover:underline"
          >
            {t("footer.login")}
          </Link>
        </p>
      </form>
    </div>
  );
}
