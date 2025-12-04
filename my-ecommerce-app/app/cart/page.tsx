"use client";

import { checkCookies } from "@/actions";
import { WishlistType } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function CartPage() {
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(true);
  const [products, setProducts] = useState<WishlistType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    const res = await fetch("/api/wishlist");
    if (!res.ok) {
      setLoading(false);
      const err = await res.json();
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Failed to fetch wishlist",
        confirmButtonColor: "#2563EB",
      });
    } else {
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }
  };

  useEffect(() => {
    // const loadWishlist = async () => {
    //   await fetchWishlist();
    // };

    const checkAuth = async () => {
      const res = await checkCookies();
      if (!res) {
        Swal.fire({
          icon: "warning",
          title: "Not Authenticated",
          text: "Please log in to view your wishlist.",
          confirmButtonColor: "#2563EB",
        }).then(() => {
          window.location.href = "/login";
        });
      } else {
        await fetchWishlist();
      }
    };

    checkAuth();
  }, []);

  const handleDeleteWishlistItem = async (wishlistId: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove this item from your wishlist?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563EB",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`/api/wishlist/${wishlistId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setProducts(products.filter((item) => item._id !== wishlistId));
          const result = await res.json();
          Swal.fire({
            icon: "success",
            title: "Deleted",
            text: result.message,
            confirmButtonColor: "#2563EB",
          });
        } else {
          const err = await res.json();
          Swal.fire({
            icon: "error",
            title: "Error",
            text: err.message || "Failed to delete item",
            confirmButtonColor: "#2563EB",
          });
        }
      }
    });
  };

  const handleAddToCart = () => {
    Swal.fire({
      icon: "info",
      title: "Under Development",
      text: "Add to Cart functionality is under development.",
      confirmButtonColor: "#2563EB",
    });
  };

  return (
    <>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-300">
            <nav className="flex space-x-8">
              <button
                id="cartTab"
                className={
                  showCart
                    ? "tab-button border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold text-lg"
                    : "tab-button border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold text-lg"
                }
                onClick={() => {
                  setShowCart(true);
                  setShowWishlist(false);
                }}
              >
                <i className="fas fa-shopping-cart mr-2" />
                Shopping Cart (<span id="cartTabCount">0</span>)
              </button>
              <button
                id="wishlistTab"
                className={
                  showWishlist
                    ? "tab-button border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold text-lg"
                    : "tab-button border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold text-lg"
                }
                onClick={() => {
                  setShowCart(false);
                  setShowWishlist(true);
                }}
              >
                <i className="fas fa-heart mr-2" />
                Wishlist (
                <span id="wishlistTabCount">{products?.length || 0}</span>)
              </button>
            </nav>
          </div>
        </div>
        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {showCart ? (
              //  Cart Content
              <div id="cartContent">
                <div id="cartItems" className="space-y-4">
                  {/* // Cart items will be loaded here */}
                </div>
                {/* Empty Cart State */}
                <div
                  id="emptyCart"
                  className="bg-white rounded-lg p-12 text-center"
                >
                  <i className="fas fa-shopping-cart text-6xl text-gray-300 mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Add some products to get started!
                  </p>
                  <a
                    href="collections.html"
                    className="inline-block bg-quip-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            ) : loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-quip-blue h-16 w-16"></div>
              </div>
            ) : (
              // Wishlist Content
              <div id="wishlistContent">
                {products && products.length > 0 ? (
                  <div id="wishlistItems" className="space-y-4">
                    {products.map((item: WishlistType) => (
                      <div
                        key={item._id}
                        className="bg-white rounded-lg p-6 flex flex-col sm:flex-row gap-6"
                      >
                        {/* Product Image */}
                        <div className="relative w-full sm:w-32 h-32 shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                          <Image
                            src={item.ProductDetails.thumbnail}
                            alt={item.ProductDetails.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <Link
                                href={`/product/${item.ProductDetails.slug}`}
                                className="text-lg font-semibold text-gray-900 hover:text-quip-blue"
                              >
                                {item.ProductDetails.name}
                              </Link>
                              <p className="text-sm text-gray-600 mt-1">
                                {item.ProductDetails.excerpt}
                              </p>
                            </div>
                            <button
                              className="text-gray-400 hover:text-red-500 transition-colors ml-4"
                              onClick={() => {
                                handleDeleteWishlistItem(item._id);
                              }}
                            >
                              <i className="fas fa-times text-xl" />
                            </button>
                          </div>

                          {/* Price and Actions */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-4">
                            <div className="text-2xl font-bold text-gray-900">
                              ${item.ProductDetails.price.toFixed(2)}
                            </div>
                            <div className="flex gap-3">
                              <button
                                className="flex-1 sm:flex-initial bg-quip-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                onClick={() => {
                                  handleAddToCart();
                                }}
                              >
                                <i className="fas fa-shopping-cart mr-2" />
                                Add to Cart
                              </button>
                              <Link
                                href={`/product/${item.ProductDetails.slug}`}
                                className="flex-1 sm:flex-initial text-center border border-quip-blue text-quip-blue px-6 py-2 rounded-lg hover:bg-quip-blue hover:text-white transition-colors font-medium"
                              >
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  // Empty Wishlist State
                  <div
                    id="emptyWishlist"
                    className="bg-white rounded-lg p-12 text-center"
                  >
                    <i className="fas fa-heart text-6xl text-gray-300 mb-4" />
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      Your wishlist is empty
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Save your favorite products for later!
                    </p>
                    <Link
                      href="/product"
                      className="inline-block bg-quip-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Browse Products
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            {showCart ? (
              //  show cart summary
              <div
                id="orderSummary"
                className="bg-white rounded-lg p-6 sticky top-24"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span id="subtotal" className="font-semibold">
                      $0.00
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span id="shipping" className="font-semibold">
                      FREE
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax (estimated)</span>
                    <span id="tax" className="font-semibold">
                      $0.00
                    </span>
                  </div>
                </div>
                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span id="total">$0.00</span>
                  </div>
                </div>
                <button
                  id="checkoutBtn"
                  className="w-full bg-quip-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
                >
                  Proceed to Checkout
                </button>
                <a
                  href="collections.html"
                  className="block text-center text-quip-blue hover:underline"
                >
                  Continue Shopping
                </a>
                {/* Free Shipping Notice */}
                <div className="mt-6 p-4 bg-quip-gray rounded-lg">
                  <div className="flex items-start">
                    <i className="fas fa-shipping-fast text-quip-teal text-xl mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Free Shipping
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        On orders over $35
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // show wishlist summary
              <div
                id="wishlistSummary"
                className="bg-white rounded-lg p-6 sticky top-24"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Wishlist Summary
                </h2>
                <div className="mb-6">
                  <div className="flex justify-between items-center text-gray-700 mb-2">
                    <span>Total Items</span>
                    <span className="font-semibold text-xl">
                      {products?.length || 0}
                    </span>
                  </div>
                  {products && products.length > 0 && (
                    <div className="flex justify-between items-center text-gray-700 mt-4">
                      <span>Total Value</span>
                      <span className="font-bold text-2xl text-quip-blue">
                        $
                        {products
                          .reduce(
                            (sum: number, item: WishlistType) =>
                              sum + item.ProductDetails.price,
                            0
                          )
                          .toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {products && products.length > 0 && (
                  <button
                    className="w-full bg-quip-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
                    onClick={() => {
                      // notify under development
                      Swal.fire({
                        icon: "info",
                        title: "Under Development",
                      });
                    }}
                  >
                    <i className="fas fa-shopping-cart mr-2" />
                    Add All to Cart
                  </button>
                )}

                <Link
                  href="/product"
                  className="block w-full text-center border border-quip-blue text-quip-blue py-4 rounded-lg font-semibold hover:bg-quip-blue hover:text-white transition-colors"
                >
                  Continue Shopping
                </Link>

                <div className="mt-6 p-4 bg-quip-gray rounded-lg">
                  <div className="flex items-start">
                    <i className="fas fa-heart text-quip-teal text-xl mr-3 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        Save for Later
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Items in your wishlist are saved and can be purchased
                        anytime
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
