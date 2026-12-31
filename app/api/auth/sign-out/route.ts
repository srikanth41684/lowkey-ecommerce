import { NextRequest, NextResponse } from "next/server";
import { deleteSession } from "@/lib/demo-store";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });
  await deleteSession(request, response);
  return response;
}
