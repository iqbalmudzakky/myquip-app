import ProducModel from "@/db/models/ProductModel";

export async function GET() {
  const products = await ProducModel.getAllProducts();
  return Response.json(products);
}
