import Link from "next/link";

export const metadata = {
  title: "About Us | E-Commerce",
  description:
    "Learn more about our e-commerce platform, our mission, and explore the site structure.",
};

export default function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>

      <section className="mb-10">
        <p className="text-gray-700 leading-relaxed">
          E-Commerce is a demo online shopping platform built using modern web
          technologies. The goal of this project is to demonstrate clean
          architecture, accessibility, SEO best practices, and multi-language
          support using Next.js.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Website Sitemap</h2>

        <ul className="space-y-2 text-blue-600">
          <li>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link href="/products" className="hover:underline">
              products
            </Link>
          </li>
          <li>
            <Link href="/cart" className="hover:underline">
              Cart
            </Link>
          </li>

          <li>
            <Link href="/login" className="hover:underline">
              Login
            </Link>
          </li>
          <li>
            <Link href="/signup" className="hover:underline">
              Signup
            </Link>
          </li>
        </ul>
      </section>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Our Location</h2>

        <p className="text-gray-700 mb-4">
          This project represents a fictional business location used for
          demonstration purposes.
        </p>

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="font-medium">E-Commerce Demo Store</p>
          <p>Cairo, Egypt</p>
          <p>Email: support@ecommerce-demo.com</p>
          <p>Phone: +20 100 000 0000</p>
        </div>
      </section>
    </main>
  );
}
