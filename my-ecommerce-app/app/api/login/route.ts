import bcrypt from "bcryptjs";
// import { sign } from "jsonwebtoken";
import { cookies } from "next/headers";

import UserModel from "@/db/models/UserModel";
import { errorHandler } from "@/helpers/errorHandler";
import { generateToken } from "@/helpers/jwt";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // await UserModel.loginUser(email, password);
    const user = await UserModel.getUserByEmail(email);

    if (!user) {
      return Response.json(
        { message: "invalid email or password" },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return Response.json(
        { message: "invalid email or password" },
        { status: 401 }
      );
    }

    const token = generateToken({ id: user._id, username: user.username });

    // const token = sign(
    //   { id: user._id, username: user.username },
    //   process.env.JWT_SECRET || "default_secret",
    //   { expiresIn: "1h" }
    // );

    const cookieStore = await cookies();
    cookieStore.set("Authorization", `Bearer ${token}`);

    return Response.json(
      { message: "User logged in successfully" },
      { status: 200 }
    );
  } catch (err) {
    return errorHandler(err);
  }
}
