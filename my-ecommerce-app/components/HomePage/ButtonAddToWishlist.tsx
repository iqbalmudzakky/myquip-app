"use client";

import { useState } from "react";
import Swal from "sweetalert2";

export default function ButtonAddWishlist({
  productId,
  isWishlisted,
}: {
  productId: string;
  isWishlisted: boolean;
}) {
  const [isWishlistedState, setIsWishlistedState] = useState(isWishlisted);

  const handleAddToWishlist = async (productId: string) => {
    const res = await fetch("/api/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    });
    if (res.ok) {
      const resData = await res.json();
      Swal.fire("Success", resData.message, "success").then(() => {
        // window.location.reload();
        setIsWishlistedState(!isWishlistedState);
      });
    } else {
      const errorData = await res.json();
      Swal.fire(
        "Error",
        errorData.message || "Failed to add to wishlist.",
        "error"
      );
    }
  };

  return (
    <button
      onClick={() => handleAddToWishlist(productId)}
      className={
        isWishlistedState
          ? "absolute top-3 right-3 bg-red-500 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
          : "absolute top-3 right-3 bg-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-gray-100"
      }
    >
      <svg
        className={
          isWishlistedState ? "w-5 h-5 text-white" : "w-5 h-5 text-gray-700"
        }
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
    </button>
  );
}
