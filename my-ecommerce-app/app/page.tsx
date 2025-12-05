export const dynamic = "force-dynamic";

import Image from "next/image";
import { cookies } from "next/headers";
import Link from "next/link";

import { ProductType } from "@/types";
import FeaturedProductCard from "@/components/HomePage/FeaturedProductCard";

export default async function HomePage() {
  let error = false;

  // fething data from api route
  const cookieStore = await cookies();
  const dataFetch = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/product`,
    {
      headers: { Cookie: cookieStore.toString() },
    }
  );
  if (!dataFetch.ok) {
    error = true;
  }

  // parse the response
  const response = await dataFetch.json();

  // destructure products from response
  const products = response?.metadata?.data;

  return (
    <>
      {/* HERO BANNER */}
      <section className="relative bg-linier-to-br from-blue-50 to-teal-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 relative z-10">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Better oral care,
                <br />
                <span className="text-quip-blue">made simple</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Electric toothbrushes designed by dentists, loved by millions.
                Start your journey to healthier teeth today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/product"
                  className="inline-block bg-quip-blue text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-800 transition-all transform hover:scale-105 text-center"
                >
                  Shop Now
                </Link>
                <Link
                  href="/learn"
                  className="inline-block bg-white text-quip-blue font-semibold px-8 py-4 rounded-lg border-2 border-quip-blue hover:bg-quip-blue hover:text-white transition-all text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>
            {/* Right Image */}
            <div className="relative z-10">
              <Image
                src="https://www.getquip.com/cdn/shop/files/2501_MKT_Ultra_PDP_ProductImg_Hero_Dusk_1.jpg?width=600"
                alt="My Quip Electric Toothbrush"
                className="w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-500"
                width={600}
                height={600}
              />
              {/* Floating Badge */}
              <div className="absolute top-10 -right-5 bg-white rounded-full shadow-2xl p-6 animate-bounce">
                <div className="text-center">
                  <p className="text-3xl font-bold text-quip-blue">4.5★</p>
                  <p className="text-xs text-gray-600 mt-1">50k+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </section>
      {/* INFO SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-8 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-quip-blue"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Dentist Designed
              </h3>
              <p className="text-gray-600">
                Clinically proven to improve oral health with gentle sonic
                vibrations
              </p>
            </div>
            {/* Feature 2 */}
            <div className="text-center p-8 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="inline-block p-4 bg-teal-100 rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-quip-teal"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                2-Minute Timer
              </h3>
              <p className="text-gray-600">
                Built-in timer ensures you brush for the dentist-recommended
                time
              </p>
            </div>
            {/* Feature 3 */}
            <div className="text-center p-8 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="inline-block p-4 bg-purple-100 rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                3-Month Battery
              </h3>
              <p className="text-gray-600">
                Long-lasting battery with easy AAA replacement, no charging
                needed
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* FEATURED PRODUCTS */}
      <section id="featured" className="py-20 bg-quip-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                Featured Products
              </h2>
              <p className="text-gray-600">
                Discover our most popular electric toothbrushes
              </p>
            </div>
            <Link
              href="/product"
              className="text-quip-blue font-semibold hover:text-blue-800 transition-colors flex items-center gap-2"
            >
              See All
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
          {/* Product Grid */}
          {error ? (
            <p className="text-red-500">
              {dataFetch.status
                ? `Error ${dataFetch.status}: ${dataFetch.statusText}`
                : "An unexpected error occurred."}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product: ProductType) => (
                <FeaturedProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
