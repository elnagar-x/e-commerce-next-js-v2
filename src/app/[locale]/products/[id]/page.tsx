// import { getProductById } from "@/services/productService";
// import ProductDetails from "@/components/ProductDetails";
// import { notFound } from "next/navigation";

// export default async function Page({ params }: { params: { id: string } }) {
//   const product = await getProductById(params.id);

//   if (!product) {
//     notFound();
//   }

//   return <ProductDetails product={product} />;
// }

import { getProductById } from "@/services/productService";
import ProductDetails from "@/components/ProductDetails";
import { notFound } from "next/navigation";
import { Metadata } from "next";

// Define the shape of our props for Next.js 15
type Props = {
  params: Promise<{ id: string }>;
};

/**
 * Dynamic Metadata for SEO
 * This ensures the browser tab and Google show the actual product name.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    return {
      title: `${product.name_en} | Your Store`,
      description: product.description_en,
    };
  } catch {
    return { title: "Product Not Found" };
  }
}

export default async function Page({ params }: Props) {
  // FEEDBACK FIX: In Next.js 15, we MUST await params before accessing properties
  const { id } = await params;

  try {
    const product = await getProductById(id);

    if (!product) {
      notFound();
    }

    return <ProductDetails product={product} />;
  } catch (error) {
    // If the fetch fails (e.g., product doesn't exist), show the 404 page
    notFound();
  }
}