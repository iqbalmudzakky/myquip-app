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
    const agg = [
      {
        $match: {
          userId: new ObjectId(userId),
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "productId",
          foreignField: "_id",
          as: "ProductDetails",
        },
      },
      {
        $unwind: {
          path: "$ProductDetails",
        },
      },
      {
        $project: {
          "JoinProduct._id": false,
          createdAt: false,
          updatedAt: false,
          "JoinProduct.description": false,
          "JoinProduct.tags": false,
          "JoinProduct.createdAt": false,
          "JoinProduct.updatedAt": false,
          "JoinProduct.images": false,
          "JoinProduct.specifications": false,
          "JoinProduct.features": false,
        },
      },
    ];
    const wishlistItems = await this.collection().aggregate(agg).toArray();
    return wishlistItems;
  }

  static async getWishlistItemById(wishlistId: string) {
    const wishlistItem = await this.collection().findOne({
      _id: new ObjectId(wishlistId),
    });
    return wishlistItem;
  }

  static async deleteWishlistItemById(wishlistId: string) {
    await this.collection().deleteOne({ _id: new ObjectId(wishlistId) });
  }
}

export default WishlistModel;
