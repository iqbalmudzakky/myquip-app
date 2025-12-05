import Image from "next/image";

import StarRating from "../ProductListPage/StarRating";
import { ProductType } from "@/types";
import ButtonAddToWishlist from "./ButtonAddToWishlist";
import ButtonAddToCart from "./ButtonAddToCart";

export default function FeaturedProductCard({
  product,
}: {
  product: ProductType;
}) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {/* Main Image */}
        <Image
          src={product?.thumbnail || ""}
          alt={product?.name || ""}
          className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300"
          width={600}
          height={600}
        />
        {/* Hover Image */}
        <Image
          src={product?.images[1]?.url || ""}
          alt={product?.name || ""}
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          width={600}
          height={600}
        />
        {/* Badge */}
        {/* <div className="absolute top-3 left-3">
          <span className="bg-quip-blue text-white text-xs font-bold px-3 py-1 rounded-full">
            Best Seller
          </span>
        </div> */}
        {/* Wishlist Button */}
        <ButtonAddToWishlist
          productId={product._id}
          isWishlisted={product.isWishlisted}
        />
      </div>
      <div className="p-5 h-58 flex flex-col justify-between">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          <a
            href="/static/product-detail.html"
            className="hover:text-quip-blue transition-colors"
          >
            {product?.name}
          </a>
        </h3>
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400 mr-2">
            <StarRating />
            <StarRating />
            <StarRating />
            <StarRating />
            <svg
              className="w-4 h-4 fill-current text-gray-300"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="text-sm text-gray-600">(245)</span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-500">Starting at</span>
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
        </div>
        {/* Quick Add Button */}
        <ButtonAddToCart />
      </div>
    </div>
  );
}
