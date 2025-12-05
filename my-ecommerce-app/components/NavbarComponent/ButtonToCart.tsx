"use client";

import { WishlistType } from "@/types";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

interface ButtonToCartProps {
  isSignedIn: boolean;
  products: WishlistType[];
}

export default function ButtonToCart({
  isSignedIn,
  products: initialProducts,
}: ButtonToCartProps) {
  const [products, setProducts] = useState<WishlistType[]>(initialProducts);

  // Fetch wishlist count on mount and set up polling
  useEffect(() => {
    if (!isSignedIn) return;

    const fetchWishlistCount = async () => {
      try {
        const res = await fetch("/api/wishlist");
        if (res.ok) {
          const data = await res.json();
          setProducts(data || []);
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      }
    };

    // Fetch immediately
    fetchWishlistCount();

    // Set up polling every 5 seconds to check for updates
    const interval = setInterval(fetchWishlistCount, 5000);

    return () => clearInterval(interval);
  }, [isSignedIn]);

  const handleToCartPage = () => {
    if (!isSignedIn) {
      Swal.fire({
        icon: "warning",
        title: "Unauthorized",
        text: "You need to login to access the cart page.",
        confirmButtonColor: "#2563EB",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/login";
        }
      });
    } else {
      window.location.href = "/cart";
    }
  };

  return (
    <button
      onClick={() => handleToCartPage()}
      className="text-gray-700 hover:text-quip-blue transition-colors relative"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        {products.length}
      </span>
    </button>
  );
}
