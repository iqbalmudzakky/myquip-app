import UserModel from "@/db/models/UserModel";
import { errorHandler } from "@/helpers/errorHandler";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    await UserModel.loginUser(email, password);

    return Response.json(
      { message: "User logged in successfully" },
      { status: 200 }
    );
  } catch (err) {
    return errorHandler(err);
  }
}
