import type { NextRequest } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ trackingCode: string }> },
) {
  const { trackingCode } = await params;
  const order = Array.from(demoStore.orders.values()).find(
    (candidate) =>
      candidate.trackingCode.toLowerCase() === trackingCode.toLowerCase(),
  );
  if (!order) {
    return Response.json({ error: "We couldn't find an order with that tracking code." }, { status: 404 });
  }

  return Response.json({
    order: {
      id: order.id,
      trackingCode: order.trackingCode,
      status: order.status,
      createdAt: order.createdAt,
      items: order.items,
    },
  });
}
