"use server";

import { cookies } from "next/headers";

export default async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("Authorization");
}

export async function checkCookies() {
  const cookieStore = await cookies();
  const token = cookieStore.get("Authorization")?.value;
  return token ? true : false;
}
