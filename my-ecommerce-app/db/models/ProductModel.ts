import { db } from "../config/mongodb";

interface QueryFilter {
  name: { $regex: string; $options: string };
  $or?: Array<{ price: { $gte: number; $lte: number } }>;
}

class ProducModel {
  static collection() {
    return db.collection("products");
  }

  static async getAllProducts(
    page: number = 1,
    limit: number = 4,
    q: string = "",
    sort: "asc" | "desc" = "asc",
    priceRanges: string[] = []
  ) {
    const skip = (page - 1) * limit;

    // Build query filter
    const query: QueryFilter = {
      name: { $regex: q, $options: "i" },
    };

    // Add price range filter if provided
    if (priceRanges.length > 0) {
      const priceConditions = priceRanges.map((range) => {
        const [min, max] = range.split('-').map(Number);
        return { price: { $gte: min, $lte: max } };
      });
      query.$or = priceConditions;
    }

    const products = await this.collection()
      .find(query)
      .skip(skip)
      .limit(limit)
      .sort({ name: sort === "asc" ? 1 : -1 })
      .toArray();

    const totalData = await this.collection().countDocuments(query);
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
