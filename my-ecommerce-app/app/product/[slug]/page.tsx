import Image from "next/image";

import { ProductType } from "@/types";
import ButtonAddWishlist from "@/components/ButtonAddWishlist";
import ButtonAddCart from "@/components/ButtonAddCart";

export default async function DetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const res = await fetch(`http://localhost:3000/api/product/${slug}`);
  if (!res.ok) {
    return <div>Product not found</div>;
  }
  const data: ProductType = await res.json();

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
              {data.name}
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
                src={data.thumbnail}
                alt={data.name}
                className="w-full h-[600px] object-cover"
                width={600}
                height={600}
              />
              <button
                id="wishlistProductBtn"
                className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
              >
                <i
                  id="wishlistIcon"
                  className="far fa-heart text-2xl text-gray-600"
                />
              </button>
            </div>
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4" id="thumbnailGallery">
              <div className="relative overflow-hidden rounded-lg bg-quip-gray">
                <Image
                  src={data.images[1].url}
                  alt={data.name}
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
              {data.name}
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
                ${data.price.toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Free shipping on orders over $35
              </p>
            </div>
            <div id="productExcerpt" className="text-gray-700 mb-8">
              {data.description}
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
            <ButtonAddWishlist />
            {/* Features List */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-3" id="featuresList">
                {data.features.map((feature, index) => (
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
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                className="tab-btn border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold"
                data-tab="description"
              >
                Description
              </button>
              <button
                className="tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
                data-tab="specifications"
              >
                Specifications
              </button>
              <button
                className="tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
                data-tab="reviews"
              >
                Reviews (2,451)
              </button>
              <button
                className="tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
                data-tab="shipping"
              >
                Shipping &amp; Returns
              </button>
            </nav>
          </div>
          {/* Tab Content */}
          <div className="py-8">
            {/* Description Tab */}
            <div id="descriptionTab" className="tab-content">
              <div
                id="productDescription"
                className="prose max-w-none text-gray-700"
              >
                Loading full description...
              </div>
            </div>
            {/* Specifications Tab */}
            <div id="specificationsTab" className="tab-content hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Dimensions
                  </h4>
                  <p className="text-gray-700">{`${`9.5" x 1" x 1"`}`}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Weight</h4>
                  <p className="text-gray-700">2.1 oz</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Battery Life
                  </h4>
                  <p className="text-gray-700">3 months (2x daily use)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Charging</h4>
                  <p className="text-gray-700">USB-C rechargeable</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Motor Type
                  </h4>
                  <p className="text-gray-700">Sonic vibration</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Waterproof
                  </h4>
                  <p className="text-gray-700">IPX7 rated</p>
                </div>
              </div>
            </div>
            {/* Reviews Tab */}
            <div id="reviewsTab" className="tab-content hidden">
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400 mr-2">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                    <span className="font-semibold text-gray-900">John D.</span>
                    <span className="text-gray-500 text-sm ml-2">
                      - 2 weeks ago
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Best toothbrush I&apos;ve ever used!
                  </h4>
                  <p className="text-gray-700">
                    The smart features and gentle vibrations make brushing so
                    much easier. My dentist noticed the difference!
                  </p>
                </div>
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400 mr-2">
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                      <i className="fas fa-star" />
                    </div>
                    <span className="font-semibold text-gray-900">
                      Sarah M.
                    </span>
                    <span className="text-gray-500 text-sm ml-2">
                      - 1 month ago
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Love the design!
                  </h4>
                  <p className="text-gray-700">
                    Sleek, modern, and actually works great. The battery lasts
                    forever and it&apos;s so easy to use.
                  </p>
                </div>
              </div>
            </div>
            {/* Shipping Tab */}
            <div id="shippingTab" className="tab-content hidden">
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Shipping</h4>
                  <p className="text-gray-700">
                    Free standard shipping on orders over $35. Orders typically
                    arrive within 5-7 business days.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Returns</h4>
                  <p className="text-gray-700">
                    We offer a 30-day money-back guarantee. If you&apos;re not
                    satisfied, return your product for a full refund.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Warranty</h4>
                  <p className="text-gray-700">
                    All electric toothbrushes come with a 1-year limited
                    warranty covering manufacturing defects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
  // return <div>Product Detail Page for {slug}</div>;
}
