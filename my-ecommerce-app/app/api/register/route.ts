import UserModel from "@/db/models/UserModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function POST(request: Request) {
  try {
    const { fullname, username, email, password } = await request.json();
    console.log(
      "fullname:",
      fullname,
      "username:",
      username,
      "email:",
      email,
      "password:",
      password
    );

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
