"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddressFormData, addressSchema } from "@/Types";
interface ShippingFormProps {
  onNext: (data: AddressFormData) => void;
  onBack: () => void;
}

export default function ShippingForm({ onNext, onBack }: ShippingFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-4">
      <h2 className="text-xl font-bold mb-4">Shipping Address</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <input
            {...register("fullName")}
            placeholder="Full Name"
            className={`p-3 border rounded-lg w-full ${
              errors.fullName ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.fullName && (
            <span className="text-xs text-red-500">
              {errors.fullName.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <input
            {...register("email")}
            placeholder="Email Address"
            className={`p-3 border rounded-lg w-full ${
              errors.email ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.email && (
            <span className="text-xs text-red-500">{errors.email.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1 col-span-1 md:col-span-2">
          <input
            {...register("address")}
            placeholder="Street Address"
            className={`p-3 border rounded-lg w-full ${
              errors.address ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.address && (
            <span className="text-xs text-red-500">
              {errors.address.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <input
            {...register("city")}
            placeholder="City"
            className={`p-3 border rounded-lg w-full ${
              errors.city ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.city && (
            <span className="text-xs text-red-500">{errors.city.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <input
            {...register("postalCode")}
            placeholder="Postal Code"
            className={`p-3 border rounded-lg w-full ${
              errors.postalCode ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.postalCode && (
            <span className="text-xs text-red-500">
              {errors.postalCode.message}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-4 pt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 border py-4 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          type="submit"
          className="flex-[2] bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg"
        >
          Continue to Payment
        </button>
      </div>
    </form>
  );
}
