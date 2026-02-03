"use client";
import React, { useState } from "react";
import ShippingAddressForm from "@/components/ShippingAddressForm";
import {
  ShoppingBag,
  MapPin,
  CreditCard,
  ChevronRight,
  CheckCircle2,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { AddressFormData } from "@/Types";
import { useCart } from "../context/cartContext";
import { useLocale } from "next-intl";
import { useTranslations } from "use-intl";

export default function CartPage() {
  const locale = useLocale(); // Returns 'en' or 'ar'

  // // We dynamically pick the keys: name_en/name_ar and description_en/description_ar
  // const productName = locale === "ar" ? product.name_ar : product.name_en;
  // const productDesc = locale === "ar" ? product.description_ar : product.description_en;

  const t = useTranslations("cart");

  const { cart, totalPrice, removeFromCart, updateQuantity } = useCart();
  const [step, setStep] = useState(1);
  const [shippingData, setShippingData] = useState<AddressFormData | null>(
    null,
  );

  const handleShippingSubmit = (data: AddressFormData) => {
    setShippingData(data);
    setStep(3);
  };

  const steps = [
    { id: 1, label: t("title"), icon: <ShoppingBag size={18} /> },
    { id: 2, label: t("shipping"), icon: <MapPin size={18} /> },
    { id: 3, label: t("payment"), icon: <CreditCard size={18} /> },
  ];

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-12 max-w-md mx-auto">
            {steps.map((s, index) => (
              <React.Fragment key={s.id}>
                <div className="flex flex-col items-center gap-2 relative">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      step >= s.id
                        ? "bg-black text-white"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {step > s.id ? <CheckCircle2 size={20} /> : s.icon}
                  </div>
                  <span
                    className={`text-xs font-bold uppercase tracking-tighter ${
                      step >= s.id ? "text-black" : "text-gray-400"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-[2px] flex-1 mx-4 -mt-6 transition-colors duration-300 ${
                      step > s.id ? "bg-black" : "bg-gray-100"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="bg-white border rounded-2xl p-6 shadow-sm min-h-[450px]">
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b pb-4">
                  <h2 className="text-xl font-bold">{t("yourCart")}</h2>
                  <span className="text-sm text-gray-500">
                    {cart.length} {t("items")}
                  </span>
                </div>

                {cart.length > 0 ? (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 py-4 border-b"
                      >
                        <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden relative flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name_en}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900 line-clamp-1">
                            {locale === "ar" ? item.name_ar : item.name_en}
                          </h3>
                          <p className="text-sm text-gray-500">${item.price}</p>
                        </div>

                        <div className="flex items-center border rounded-lg bg-white">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-3 py-1 text-gray-400 hover:text-black transition-colors"
                          >
                            −
                          </button>
                          <span className="text-sm font-semibold w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-3 py-1 text-gray-400 hover:text-black transition-colors"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-300 hover:text-red-500 transition-colors pl-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <ShoppingBag
                      className="mx-auto text-gray-200 mb-4"
                      size={48}
                    />
                    <p className="text-gray-500 font-medium">{t("empty")}</p>
                  </div>
                )}

                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all mt-6"
                >
                  {t("continueToShipping")} <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <ShippingAddressForm
                onNext={handleShippingSubmit}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold">{t("title")}</h2>

                <div className="bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">
                    {t("paymentStep.shippingTo")}
                  </p>

                  <p className="text-sm font-medium text-gray-700">
                    {shippingData?.fullName} — {shippingData?.address},{" "}
                    {shippingData?.city}
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    { key: "card", label: t("paymentStep.methods.card") },
                    { key: "paypal", label: t("paymentStep.methods.paypal") },
                    { key: "cod", label: t("paymentStep.methods.cod") },
                  ].map((method) => (
                    <label
                      key={method.key}
                      className="flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:border-black transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">
                          <input
                            type="radio"
                            name="payment"
                            className="w-2 h-2 accent-black"
                          />
                        </div>

                        <span className="font-semibold text-gray-700">
                          {method.label}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4 pt-6">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 border border-gray-200 py-4 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all"
                  >
                    {t("paymentStep.buttons.back")}
                  </button>

                  <button className="flex-[2] bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-100">
                    {t("paymentStep.buttons.placeOrder")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="w-full lg:w-[400px]">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-6">{t("orderSummary")}</h2>

            <div className="space-y-4 border-b pb-6">
              <div className="flex justify-between text-gray-600">
                <span>{t("subtotal")}</span>
                <span className="font-bold text-gray-900">{totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t("estimatedShipping")}</span>
                <span className="text-green-600 font-bold italic">
                  {t("calculatedNextStep")}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{t("tax")}</span>
                <span className="font-bold text-gray-900">$0.00</span>
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <span className="text-xl font-bold">{t("total")}</span>
              <div className="text-right">
                <span className="text-2xl font-black block">$0.00</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                  {t("includingVat")}
                </span>
              </div>
            </div>

            {step === 1 && (
              <div className="mt-8 p-4 bg-blue-50 rounded-lg flex gap-3 text-blue-700 text-xs leading-relaxed">
                <CheckCircle2 size={16} className="shrink-0" />
                <p>{t("freeShippingNotice")}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
