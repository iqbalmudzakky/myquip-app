import WishlistModel from "@/db/models/WishlistModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    // check if wishlist item exists
    const wishlistItem = await WishlistModel.getWishlistItemById(id);
    if (!wishlistItem)
      throw { message: "Wishlist item not found", status: 404 };

    await WishlistModel.deleteWishlistItemById(id);
    return Response.json({ message: "Wishlist item deleted successfully" });
  } catch (err) {
    return errorHandler(err);
  }
}
