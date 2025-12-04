import { ObjectId } from "mongodb";
import { db } from "../config/mongodb";

class WishlistModel {
  static collection() {
    return db.collection("wishlists");
  }

  static async addToWishlist(userId: string, productId: string) {
    // Check if the product is already in the user's wishlist
    const isWhishlisted = await this.collection().findOne({
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
    });
    if (isWhishlisted) {
      throw { message: "Product already in wishlist", status: 400 };
    }

    const newWishlistItem = {
      userId: new ObjectId(userId),
      productId: new ObjectId(productId),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await this.collection().insertOne(newWishlistItem);
    return "Product added to wishlist!";
  }

  static async getWishlistByUserId(userId: string) {
    const wishlistItems = await this.collection()
      .find({ userId: new ObjectId(userId) })
      .toArray();
    return wishlistItems;
  }
}

export default WishlistModel;
