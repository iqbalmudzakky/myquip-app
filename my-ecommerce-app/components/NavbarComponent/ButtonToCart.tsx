"use client";

import Swal from "sweetalert2";

export default function ButtonToCart({ isSignedIn }: { isSignedIn: boolean }) {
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
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <span className="absolute -top-2 -right-2 bg-quip-blue text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
        0
      </span>
    </button>
  );
}
