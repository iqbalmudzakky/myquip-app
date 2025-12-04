import ProducModel from "@/db/models/ProductModel";
import WishlistModel from "@/db/models/WishlistModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    // get user login wishlist data
    const userId = request.headers.get("x-user-id") as string;
    const wishlist = await WishlistModel.getWishlistByUserId(userId);

    // get product by slug
    const product = await ProducModel.getProductBySlug(slug);
    if (!product) throw { message: "Product not found", status: 404 };

    // Add wishlist status to product
    const isWishlisted = wishlist.some(
      (item) => item.productId.toString() === product._id.toString()
    );

    product.isWishlisted = isWishlisted;
    return Response.json(product);
  } catch (err) {
    return errorHandler(err);
  }
}
