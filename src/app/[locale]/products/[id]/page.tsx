import { getProductById } from "@/services/productService";
import ProductDetails from "@/components/ProductDetails";
import { notFound } from "next/navigation";
import { Metadata } from "next";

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
  const { id } = await params;

  try {
    const product = await getProductById(id);

    if (!product) {
      notFound();
    }

    return <ProductDetails product={product} />;
  } catch (error) {
    notFound();
  }
}
