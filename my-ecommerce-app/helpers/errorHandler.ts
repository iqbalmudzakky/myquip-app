import { MongoServerSelectionError } from "mongodb";
import * as z from "zod";

export function errorHandler(err: unknown) {
  console.log("🚀 ~ errorHandler ~ err:", err);
  let error = err as { message: string; status: number };

  if (err instanceof MongoServerSelectionError) {
    error = {
      message: "Internal Server Error: Database connection failed",
      status: 500,
    };
  }

  if (err instanceof z.ZodError) {
    error = {
      message: err.issues[0].message,
      // message: err.issues.map((e) => e.message).join(", "),
      status: 400,
    };
  }

  return Response.json(
    { message: error.message || "Internal Server Error" },
    { status: error.status || 500 }
  );
}
