import { z } from "zod";
export type productType = {
  id: string;
  name_en: string;
  name_ar: string;
  price: number;
  category: string;
  image: string;
  description_en: string;
  description_ar: string;
  inStock: true;
};
export type userType = {
  id: string;
  name: string;
  email: string;
  password: string;
};
export interface AuthContextType {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  signup: (userData: userType) => Promise<void>;
}

export const addressSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Please enter a complete street address"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(3, "Invalid postal code"),
});

export type AddressFormData = z.infer<typeof addressSchema>;
