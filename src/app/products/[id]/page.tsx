import { getProductById } from "@/services/productService";
import ProductDetails from "@/components/ProductDetails";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
