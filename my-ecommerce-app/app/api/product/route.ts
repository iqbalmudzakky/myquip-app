import ProducModel from "@/db/models/ProductModel";
import WishlistModel from "@/db/models/WishlistModel";
import { errorHandler } from "@/helpers/errorHandler";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "4");
    const q = searchParams.get("q") || "";
    const sortParam = searchParams.get("sort") || "asc";
    const sort: "asc" | "desc" = sortParam === "desc" ? "desc" : "asc";
    const priceRangesParam = searchParams.get("priceRanges") || "";
    const priceRanges = priceRangesParam ? priceRangesParam.split(',').filter(Boolean) : [];

    // get user login wishlist data
    const userId = request.headers.get("x-user-id") as string;
    // console.log("🚀 ~ GET ~ userId:", userId);

    const wishlist = await WishlistModel.getWishlistByUserId(userId);
    // console.log("🚀 ~ GET ~ wishlist:", wishlist);

    const products = await ProducModel.getAllProducts(page, limit, q, sort, priceRanges);
    // console.log("🚀 ~ GET ~ products:", products);

    // Add wishlist status to each product
    products.metadata.data = products.metadata.data.map((product) => {
      const isWishlisted = wishlist.some(
        (item) => item.productId.toString() === product._id.toString()
      );
      return {
        ...product,
        isWishlisted,
      };
    });

    return Response.json(products);
  } catch (err) {
    return errorHandler(err);
  }
}
