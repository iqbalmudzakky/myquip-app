"use client";

import Swal from "sweetalert2";

export default function ButtonAddCart() {
  const handleQuickAdd = () => {
    Swal.fire("Info", "This feature is under development.", "info");
  };
  return (
    <button
      id="addToCartBtn"
      className="w-full bg-quip-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
      onClick={handleQuickAdd}
    >
      Add to Cart
    </button>
  );
}
