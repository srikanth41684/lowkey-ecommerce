import { NextRequest, NextResponse } from "next/server";
import { readJsonObject } from "@/lib/api";
import {
  createSession,
  getStoredUserByEmail,
  toPublicUser,
  verifyPassword,
} from "@/lib/demo-store";

export async function POST(request: NextRequest) {
  const parsed = await readJsonObject(request);
  if ("response" in parsed) return parsed.response;

  const email =
    typeof parsed.data.email === "string"
      ? parsed.data.email.trim().toLowerCase()
      : "";
  const password =
    typeof parsed.data.password === "string" ? parsed.data.password : "";
  const user = await getStoredUserByEmail(email);

  if (
    !user ||
    !password ||
    !verifyPassword(password, user.passwordSalt, user.passwordHash)
  ) {
    return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
  }

  const response = NextResponse.json({ user: toPublicUser(user) });
  await createSession(response, user.id);
  return response;
}
