import type { NextRequest } from "next/server";
import { readJsonObject } from "@/lib/api";
import { bestSellers } from "@/lib/catalog";
import {
  createOrderId,
  createTrackingCode,
  demoStore,
  getCurrentUser,
  type DemoOrder,
  type OrderItem,
  type ShippingAddress,
} from "@/lib/demo-store";
import { calculateShipping } from "@/lib/pricing";

function isString(value: unknown, minimum: number, maximum: number): value is string {
  return (
    typeof value === "string" &&
    value.trim().length >= minimum &&
    value.trim().length <= maximum
  );
}

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) {
    return Response.json({ error: "Sign in to view your orders." }, { status: 401 });
  }

  const orders = Array.from(demoStore.orders.values())
    .filter((order) => order.userId === user.id)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
    .map((order) => {
      const { userId, ...publicOrder } = order;
      void userId;
      return publicOrder;
    });

  return Response.json({ orders });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) {
    return Response.json({ error: "Sign in before placing an order." }, { status: 401 });
  }

  const parsed = await readJsonObject(request);
  if ("response" in parsed) return parsed.response;

  const addressValue = parsed.data.shippingAddress;
  if (!addressValue || typeof addressValue !== "object" || Array.isArray(addressValue)) {
    return Response.json({ error: "Enter a shipping address." }, { status: 400 });
  }
  const address = addressValue as Record<string, unknown>;
  if (
    !isString(address.name, 2, 80) ||
    !isString(address.phone, 7, 24) ||
    !/^[0-9+() -]+$/.test(address.phone.trim()) ||
    !isString(address.addressLine, 5, 160) ||
    !isString(address.city, 2, 80) ||
    !isString(address.postalCode, 3, 12) ||
    !/^[A-Za-z0-9 -]+$/.test(address.postalCode.trim())
  ) {
    return Response.json(
      { error: "Check the name, phone, address, city, and postal code." },
      { status: 400 },
    );
  }

  const requestedItems = parsed.data.items;
  if (
    !Array.isArray(requestedItems) ||
    requestedItems.length === 0 ||
    requestedItems.length > 30
  ) {
    return Response.json({ error: "Your bag is empty or contains too many items." }, { status: 400 });
  }

  const quantities = new Map<number, number>();
  for (const item of requestedItems) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return Response.json({ error: "The bag contains an invalid item." }, { status: 400 });
    }
    const { productId, quantity } = item as Record<string, unknown>;
    if (
      typeof productId !== "number" ||
      !Number.isInteger(productId) ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 20
    ) {
      return Response.json({ error: "Product quantities must be between 1 and 20." }, { status: 400 });
    }
    quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
    if ((quantities.get(productId) ?? 0) > 20) {
      return Response.json({ error: "A product quantity cannot exceed 20." }, { status: 400 });
    }
  }

  const orderItems: OrderItem[] = [];
  for (const [productId, quantity] of quantities) {
    const product = bestSellers.find(
      (candidate) => candidate.id === productId && candidate.status === "active",
    );
    if (!product) {
      return Response.json({ error: "A product in your bag is no longer available." }, { status: 400 });
    }
    orderItems.push({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
    });
  }

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = calculateShipping(subtotal);
  const shippingAddress: ShippingAddress = {
    name: address.name.trim(),
    phone: address.phone.trim(),
    addressLine: address.addressLine.trim(),
    city: address.city.trim(),
    postalCode: address.postalCode.trim(),
  };
  let id = createOrderId();
  while (demoStore.orders.has(id)) id = createOrderId();
  let trackingCode = createTrackingCode();
  while (
    Array.from(demoStore.orders.values()).some(
      (order) => order.trackingCode === trackingCode,
    )
  ) {
    trackingCode = createTrackingCode();
  }

  const order: DemoOrder = {
    id,
    trackingCode,
    userId: user.id,
    items: orderItems,
    subtotal,
    shipping,
    total: subtotal + shipping,
    shippingAddress,
    status: "processing",
    paymentStatus: "not-charged",
    createdAt: new Date().toISOString(),
  };
  demoStore.orders.set(order.id, order);

  const { userId: _userId, ...publicOrder } = order;
  void _userId;
  return Response.json({ order: publicOrder }, { status: 201 });
}
