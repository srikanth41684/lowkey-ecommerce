import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { readJsonObject } from "@/lib/api";
import {
  createPasswordHash,
  createSession,
  createStoredUser,
  toPublicUser,
} from "@/lib/demo-store";

export async function POST(request: NextRequest) {
  const parsed = await readJsonObject(request);
  if ("response" in parsed) return parsed.response;

  const name =
    typeof parsed.data.name === "string" ? parsed.data.name.trim() : "";
  const email =
    typeof parsed.data.email === "string"
      ? parsed.data.email.trim().toLowerCase()
      : "";
  const password =
    typeof parsed.data.password === "string" ? parsed.data.password : "";

  if (name.length < 2 || name.length > 80) {
    return Response.json({ error: "Name must be between 2 and 80 characters." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return Response.json({ error: "Password must be 8 to 128 characters." }, { status: 400 });
  }
  const { salt, hash } = createPasswordHash(password);
  const user = {
    id: randomUUID(),
    name,
    email,
    passwordHash: hash,
    passwordSalt: salt,
  };
  const created = await createStoredUser(user);
  if (!created) {
    return Response.json({ error: "An account with this email already exists." }, { status: 409 });
  }

  const response = NextResponse.json({ user: toPublicUser(user) }, { status: 201 });
  await createSession(response, user.id);
  return response;
}
