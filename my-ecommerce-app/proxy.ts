import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
// import { verify } from "jsonwebtoken";

import { errorHandler } from "./helpers/errorHandler";
import { verifyToken } from "./helpers/jwt";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/wishlist")) {
    try {
      const cookieStore = await cookies();
      const authCookie = cookieStore.get("Authorization");

      if (!authCookie) {
        throw { message: "Please login first", status: 401 };
      }

      const [type, token] = authCookie.value.split(" ");
      if (type !== "Bearer" || !token) {
        throw { message: "Invalid token format", status: 401 };
      }

      const decoded = verifyToken(token) as { id: string; username: string };

      // const decoded = verify(token, process.env.JWT_SECRET as string) as {
      //   id: string;
      //   username: string;
      // };

      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-user-id", decoded.id);
      requestHeaders.set("x-user-username", decoded.username);

      const response = NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });

      return response;
    } catch (err) {
      return errorHandler(err);
    }
  }

  if (request.nextUrl.pathname.startsWith("/api/product")) {
    try {
      const cookieStore = await cookies();
      const authCookie = cookieStore.get("Authorization");

      if (authCookie) {
        const token = authCookie.value.split(" ")[1];
        const decoded = verifyToken(token) as { id: string; username: string };

        const requestHeaders = new Headers(request.headers);
        requestHeaders.set("x-user-id", decoded.id);
        requestHeaders.set("x-user-username", decoded.username);

        const response = NextResponse.next({
          request: {
            headers: requestHeaders,
          },
        });

        return response;
      }
    } catch (err) {
      return errorHandler(err);
    }
  }
}

export const config = {
  matcher: ["/api/wishlist/:path*", "/api/product/:path*"],
};
