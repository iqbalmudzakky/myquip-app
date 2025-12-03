"use client";

import { ProductType } from "@/types";
import { useState } from "react";

export default function TabNavProdList({ product }: { product: ProductType }) {
  const [showDescription, setShowDescription] = useState(true);
  const [showSpecifications, setShowSpecifications] = useState(false);
  const [showReviews, setShowReviews] = useState(false);
  const [showShipping, setShowShipping] = useState(false);

  // Render specifications dynamically
  const specifications = product.specifications;
  const specKeys = Object.keys(specifications);
  const specValues = Object.values(specifications);
  const totalSpecs = specKeys.length;
  return (
    <div className="mt-16">
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => {
              setShowDescription(true);
              setShowSpecifications(false);
              setShowReviews(false);
              setShowShipping(false);
            }}
            className={
              showDescription
                ? "tab-btn border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold"
                : "tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
            }
            data-tab="description"
          >
            Description
          </button>
          <button
            onClick={() => {
              setShowDescription(false);
              setShowSpecifications(true);
              setShowReviews(false);
              setShowShipping(false);
            }}
            className={
              showSpecifications
                ? "tab-btn border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold"
                : "tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
            }
            data-tab="specifications"
          >
            Specifications
          </button>
          <button
            onClick={() => {
              setShowDescription(false);
              setShowSpecifications(false);
              setShowReviews(true);
              setShowShipping(false);
            }}
            className={
              showReviews
                ? "tab-btn border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold"
                : "tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
            }
            data-tab="reviews"
          >
            Reviews (2,451)
          </button>
          <button
            onClick={() => {
              setShowDescription(false);
              setShowSpecifications(false);
              setShowReviews(false);
              setShowShipping(true);
            }}
            className={
              showShipping
                ? "tab-btn border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold"
                : "tab-btn border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold"
            }
            data-tab="shipping"
          >
            Shipping &amp; Returns
          </button>
        </nav>
      </div>
      {/* Tab Content */}
      <div className="py-8">
        {/* Description Tab */}
        <div
          id="descriptionTab"
          className={showDescription ? "tab-content" : "tab-content hidden"}
        >
          <div
            id="productDescription"
            className="prose max-w-none text-gray-700"
          >
            {product.description}
          </div>
        </div>
        {/* Specifications Tab */}
        <div
          id="specificationsTab"
          className={showSpecifications ? "tab-content" : "tab-content hidden"}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specKeys.map((key, index) => (
              <div key={index}>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {key
                    .split("_")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </h4>
                <p className="text-gray-700">{specValues[index]}</p>
              </div>
            ))}
            {/* <div>
              <h4 className="font-semibold text-gray-900 mb-2">Dimensions</h4>
              <p className="text-gray-700">{`${`9.5" x 1" x 1"`}`}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Weight</h4>
              <p className="text-gray-700">2.1 oz</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Battery Life</h4>
              <p className="text-gray-700">3 months (2x daily use)</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Charging</h4>
              <p className="text-gray-700">USB-C rechargeable</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Motor Type</h4>
              <p className="text-gray-700">Sonic vibration</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Waterproof</h4>
              <p className="text-gray-700">IPX7 rated</p>
            </div> */}
          </div>
        </div>
        {/* Reviews Tab */}
        <div
          id="reviewsTab"
          className={showReviews ? "tab-content" : "tab-content hidden"}
        >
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
                The smart features and gentle vibrations make brushing so much
                easier. My dentist noticed the difference!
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
                <span className="font-semibold text-gray-900">Sarah M.</span>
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
        <div
          id="shippingTab"
          className={showShipping ? "tab-content" : "tab-content hidden"}
        >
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
                All electric toothbrushes come with a 1-year limited warranty
                covering manufacturing defects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
