import type { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/demo-store";

export async function GET(request: NextRequest) {
  return Response.json({ user: await getCurrentUser(request) });
}
