"use client";

import Swal from "sweetalert2";

export default function ButtonAddToCart() {
  const handleQuickAdd = () => {
    Swal.fire("Info", "This feature is under development.", "info");
  };
  return (
    <button
      onClick={() => handleQuickAdd()}
      className="w-full bg-quip-blue text-white font-semibold py-3 rounded-lg hover:bg-blue-800 transition-all transform hover:scale-105"
    >
      Quick Add
    </button>
  );
}
