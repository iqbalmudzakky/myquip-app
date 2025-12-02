import UserModel from "@/db/models/UserModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function POST(request: Request) {
  try {
    const { fullname, username, email, password } = await request.json();

    await UserModel.createUser({
      fullname,
      username,
      email,
      password,
    });

    return Response.json(
      { message: "User registered successfully" },
      { status: 201 }
    );
  } catch (err) {
    return errorHandler(err);
  }
}
