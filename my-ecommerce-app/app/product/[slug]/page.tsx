export const dynamic = "force-dynamic";

import Image from "next/image";
import { cookies } from "next/headers";

import { ProductType } from "@/types";
import ButtonAddWishlist from "@/components/DetailPage/ButtonAddToWishlist";
import ButtonAddCart from "@/components/DetailPage/ButtonAddToCart";
import TabNavProdList from "@/components/DetailPage/TabNavProdList";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // fetch post information
  const cookieStore = await cookies();
  const product: ProductType = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/product/${slug}`,
    {
      headers: { Cookie: cookieStore.toString() },
    }
  ).then((res) => res.json());

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function DetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cookieStore = await cookies();
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/product/${slug}`,
    {
      headers: { Cookie: cookieStore.toString() },
    }
  );
  if (!res.ok) {
    return <div>Product not found</div>;
  }
  const product: ProductType = await res.json();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-quip-gray py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-600">
            <a href="index.html" className="hover:text-quip-blue">
              Home
            </a>
            <i className="fas fa-chevron-right mx-2 text-xs" />
            <a href="collections.html" className="hover:text-quip-blue">
              Electric Toothbrushes
            </a>
            <i className="fas fa-chevron-right mx-2 text-xs" />
            <span className="text-gray-900" id="breadcrumbProduct">
              {product.name}
            </span>
          </div>
        </div>
      </div>
      {/* Product Detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-lg bg-quip-gray">
              <Image
                src={product.thumbnail}
                alt={product.name}
                className="w-full h-[600px] object-cover"
                width={600}
                height={600}
              />
              <button
                id="wishlistProductBtn"
                // className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                className={
                  product.isWishlisted
                    ? "absolute top-4 right-4 rounded-full shadow-lg  hover:bg-red-200 transition-colors"
                    : "absolute top-4 right-4 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                }
              >
                <i
                  id="wishlistIcon"
                  // className="far fa-heart text-2xl text-gray-600"
                  className={
                    product.isWishlisted
                      ? "fas fa-heart text-2xl text-red-500"
                      : "far fa-heart text-2xl text-gray-600"
                  }
                />
              </button>
            </div>
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4" id="thumbnailGallery">
              <div className="relative overflow-hidden rounded-lg bg-quip-gray">
                <Image
                  src={product.images[1].url}
                  alt={product.name}
                  className="w-full h-50 object-cover"
                  width={300}
                  height={300}
                />
              </div>
            </div>
          </div>
          {/* Product Info */}
          <div>
            <h1
              id="productName"
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center">
                <div className="flex text-yellow-400">
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  (4.8) 2,451 reviews
                </span>
              </div>
            </div>
            <div className="mb-6">
              <p id="productPrice" className="text-3xl font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Free shipping on orders over $35
              </p>
            </div>
            <div id="productExcerpt" className="text-gray-700 mb-8">
              {product.description}
            </div>
            {/* Color Selector */}
            {/* <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Color: <span id="selectedColorName">Slate</span>
              </label>
              <div className="flex space-x-3" id="colorOptions">
                <button
                  className="w-8 h-8 rounded-full border-2 border-quip-blue"
                  style={{ backgroundColor: "#4A5568" }}
                />
              </div>
            </div> */}
            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <button
                  id="decreaseQty"
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <i className="fas fa-minus text-sm" />
                </button>
                <span
                  id="quantity"
                  className="text-xl font-semibold w-12 text-center"
                >
                  1
                </span>
                <button
                  id="increaseQty"
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <i className="fas fa-plus text-sm" />
                </button>
              </div>
            </div>
            {/* Add to Cart Button */}
            <ButtonAddCart />
            {/* Add to Wishlist Button */}
            <ButtonAddWishlist
              productId={product._id}
              isWishlisted={product.isWishlisted}
            />
            {/* Features List */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-3" id="featuresList">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <i className="fas fa-check text-quip-teal mt-1 mr-3" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
                {/* <li className="flex items-start">
                  <i className="fas fa-check text-quip-teal mt-1 mr-3" />
                  <span className="text-gray-700">
                    Built-in 2-minute timer with 30-second pulses
                  </span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-quip-teal mt-1 mr-3" />
                  <span className="text-gray-700">
                    Waterproof and shower-safe
                  </span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-quip-teal mt-1 mr-3" />
                  <span className="text-gray-700">
                    3-month battery life on single charge
                  </span>
                </li> */}
              </ul>
            </div>
          </div>
        </div>
        {/* Description Tabs */}
        <TabNavProdList product={product} />
      </div>
    </>
  );
  // return <div>Product Detail Page for {slug}</div>;
}
