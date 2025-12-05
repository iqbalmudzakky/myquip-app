import * as z from "zod";
import bcrypt from "bcryptjs";
import { db } from "../config/mongodb";

interface UserType {
  fullname: string;
  username: string;
  email: string;
  password: string;
}

const UserScehma = z.object({
  fullname: z.string().min(1, { message: "Full name is required" }),
  username: z.string().min(1, { message: "Username is required" }),
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

class UserModel {
  static collection() {
    return db.collection("users");
  }

  static async createUser(newUser: UserType) {
    UserScehma.parse(newUser);

    const existingUser = await this.collection().findOne({
      $or: [{ email: newUser.email }, { username: newUser.username }],
    });

    if (existingUser) {
      throw {
        message: "Email or Username already in use",
        status: 409,
      };
    }

    const hashedPassword = await bcrypt.hash(newUser.password, 10);
    newUser.password = hashedPassword;

    await this.collection().insertOne(newUser);
    return newUser;
  }

  // static async loginUser(email: string, password: string) {
  //   UserScehma.pick({ email: true, password: true }).parse({ email, password });

  //   const user = await this.collection().findOne({ email });
  //   if (!user) {
  //     throw {
  //       message: "Email not registered",
  //       status: 404,
  //     };
  //   }

  //   const isPasswordValid = await bcrypt.compare(password, user.password);
  //   if (!isPasswordValid) {
  //     throw {
  //       message: "Invalid password",
  //       status: 401,
  //     };
  //   }

  //   return user;
  // }

  static async getUserByEmail(email: string) {
    const user = await this.collection().findOne({ email });
    return user;
  }
}

export default UserModel;
