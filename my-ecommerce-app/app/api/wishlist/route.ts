import WishlistModel from "@/db/models/WishlistModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function POST(request: Request) {
  try {
    const userId = request.headers.get("x-user-id") as string;

    const { productId } = await request.json();

    const result = await WishlistModel.addToWishlist(userId, productId);

    return Response.json({ message: result }, { status: 201 });
  } catch (err) {
    return errorHandler(err);
  }
}

export async function GET(request: Request) {
  try {
    const userId = request.headers.get("x-user-id") as string;

    const wishlistItems = await WishlistModel.getWishlistByUserId(userId);

    return Response.json(wishlistItems);
  } catch (err) {
    return errorHandler(err);
  }
}

// export async function DELETE(request: Request) {}
