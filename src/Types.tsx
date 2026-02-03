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


export const createAddressSchema = (t: (key: string) => string) =>
  z.object({
    fullName: z.string().min(3, t("validation.fullNameRequired")),

    email: z.string().email(t("validation.emailInvalid")),

    address: z.string().min(5, t("validation.addressRequired")),

    city: z.string().min(2, t("validation.cityRequired")),

    postalCode: z.string().min(3, t("validation.postalCodeRequired")),
  });

export type AddressFormData = z.infer<ReturnType<typeof createAddressSchema>>;
