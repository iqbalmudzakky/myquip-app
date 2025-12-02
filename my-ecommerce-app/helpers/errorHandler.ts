import * as z from "zod";

export function errorHandler(err: unknown) {
  let error = err as { message: string; status: number };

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
