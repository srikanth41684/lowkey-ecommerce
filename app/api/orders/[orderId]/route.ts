import type { NextRequest } from "next/server";
import { getCurrentUser, getOrderForUser } from "@/lib/demo-store";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const user = await getCurrentUser(request);
  if (!user) {
    return Response.json({ error: "Sign in to view this order." }, { status: 401 });
  }

  const { orderId } = await params;
  const order = getOrderForUser(orderId, user.id);
  if (!order) {
    return Response.json({ error: "Order not found." }, { status: 404 });
  }

  const { userId: _userId, ...publicOrder } = order;
  void _userId;
  return Response.json({ order: publicOrder });
}
