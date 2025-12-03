import ProducModel from "@/db/models/ProductModel";
import { errorHandler } from "@/helpers/errorHandler";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "4");

    const products = await ProducModel.getAllProducts(page, limit);
    return Response.json(products);
  } catch (err) {
    return errorHandler(err);
  }
}
