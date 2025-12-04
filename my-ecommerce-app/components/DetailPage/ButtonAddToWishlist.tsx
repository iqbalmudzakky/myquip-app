"use client";

import Swal from "sweetalert2";

export default function ButtonAddWishlist({
  productId,
  isWishlisted,
}: {
  productId: string;
  isWishlisted: boolean;
}) {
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
        window.location.reload();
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
      id="addToWishlistBtn"
      onClick={() => handleAddToWishlist(productId)}
      // className="w-full border-2 border-gray-300 text-gray-900 py-4 rounded-lg font-semibold hover:border-quip-blue hover:text-quip-blue transition-colors mb-8"
      className={
        isWishlisted
          ? "w-full border-2 border-gray-300 text-gray-500 py-4 rounded-lg font-semibold mb-8 "
          : "w-full border-2 border-gray-300 text-gray-900 py-4 rounded-lg font-semibold hover:border-quip-blue hover:text-quip-blue transition-colors mb-8"
      }
      // disabled={isWishlisted}
    >
      <i className="far fa-heart mr-2" />
      Add to Wishlist
    </button>
  );
}
