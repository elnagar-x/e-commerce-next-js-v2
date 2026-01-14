import ProductList from "@/components/ProductList";
import {
  getProductsByCategory,
  getSampleProducts,
} from "@/services/productService";
import Image from "next/image";
import Link from "next/link";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category || "all";
  const products =
    category === "all"
      ? await getSampleProducts()
      : await getProductsByCategory(category);

  return (
    <div>
      <div className="relative aspect-3/1 mb-12 mx-5">
        <Image src={"/featured.png"} alt="featured" fill />
      </div>

      <ProductList category={category} params="homepage" products={products} />
      <Link
        href={category ? `/products/?category=${category}` : "/products"}
        className="text-gray-600 font-medium hover:text-blue-500 hover:underline transition-colors mb-6 mt-3 flex justify-end"
      >
        View all Products →
      </Link>
    </div>
  );
};

export default Homepage;
