import { db } from "../config/mongodb";

class ProducModel {
  static collection() {
    return db.collection("products");
  }

  static async getAllProducts(
    page: number = 1,
    limit: number = 4,
    q: string = ""
  ) {
    const skip = (page - 1) * limit;

    const products = await this.collection()
      .find({ name: { $regex: q, $options: "i" } })
      .skip(skip)
      .limit(limit)
      .toArray();

    const totalData = await this.collection().countDocuments({
      name: { $regex: q, $options: "i" },
    });
    const totalPages = Math.ceil(totalData / limit);

    const metadata = {
      data: products,
      page,
      dataPerPage: limit,
      totalData,
      totalPages,
      hasMore: page < totalPages,
    };
    return { metadata };
  }

  static async getProductBySlug(slug: string) {
    const product = await this.collection().findOne({ slug });
    return product;
  }
}

export default ProducModel;
