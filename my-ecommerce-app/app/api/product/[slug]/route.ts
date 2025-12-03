import ProducModel from "@/db/models/ProductModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const product = await ProducModel.getProductBySlug(slug);
    if (!product) throw { message: "Product not found", status: 404 };
    return Response.json(product);
  } catch (err) {
    return errorHandler(err);
  }
}
