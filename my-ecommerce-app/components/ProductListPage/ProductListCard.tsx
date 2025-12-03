"use client";

import { ProductType } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default function ProductListCard({ product }: { product: ProductType }) {
  const handleAddToWishlist = (productName: string) => {
    // Implementasi penambahan ke wishlist
    console.log(`Added ${productName} to wishlist!`);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <Link
        href={`/product/${product.slug}`}
        className="block relative overflow-hidden"
      >
        <Image
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:opacity-0 transition-opacity duration-300"
          width={600}
          height={600}
        />
        <Image
          src={product.images[1].url}
          alt={product.name}
          className="w-full h-80 object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          width={600}
          height={600}
        />
      </Link>
      <div className="p-4 h-50 flex flex-col justify-between">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-semibold text-gray-900 mb-2 hover:text-quip-blue">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </p>
          <button
            onClick={() => handleAddToWishlist(product.name)}
            className="wishlist-btn p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <i className="far fa-heart text-xl text-gray-400" />
          </button>
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="mt-4 block w-full bg-quip-blue text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
