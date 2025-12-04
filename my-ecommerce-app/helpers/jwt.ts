import { sign, verify } from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET;
export const generateToken = (payload: object): string => {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  return sign(payload, JWT_SECRET);
};
export const verifyToken = (token: string): object | null => {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  try {
    return verify(token, JWT_SECRET) as object;
  } catch (error) {
    if (error instanceof Error && error.name === "TokenExpiredError") {
      return { message: "Token expired", status: 401 };
    } else {
      return { message: "Invalid token", status: 401 };
    }
  }
};
