"use client";
import { useAuth } from "@/app/[locale]/context/AuthContext";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const t = useTranslations("signupPage");
  
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(); 
    router.push("/products"); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-sm border w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          {t("loginTitle")}
        </h1>
        <div className="space-y-4">
          <input
            type="email"
            placeholder={t("fields.email")}
            className="w-full p-3 border rounded-lg outline-none"
            required
          />
          <input
            type="password"
            placeholder={t("fields.password")}
            className="w-full p-3 border rounded-lg outline-none"
            required
          />
          <button className="w-full bg-sky-900  text-white p-3 rounded-lg font-bold hover:bg-gray-800 transition">
            {t("buttons.login")}
          </button>
        </div>
      </form>
    </div>
  );
}
