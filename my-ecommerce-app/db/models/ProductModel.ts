import { db } from "../config/mongodb";

class ProducModel {
  static collection() {
    return db.collection("products");
  }

  static async getAllProducts() {
    // implentasi pagination
    const page = 1;
    const limit = 4;
    const skip = (page - 1) * limit;
    const products = await this.collection()
      .find({})
      .skip(skip)
      .limit(limit)
      .toArray();
    const metadata = {
      data: products,
      page,
      dataPerPage: limit,
      totalData: await this.collection().countDocuments(),
    };
    return { metadata };
  }
}

export default ProducModel;
