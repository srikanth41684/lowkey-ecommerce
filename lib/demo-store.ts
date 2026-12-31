import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
}

interface StoredUser extends DemoUser {
  passwordHash: string;
  passwordSalt: string;
}

interface DemoSession {
  userId: string;
  expiresAt: number;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  addressLine: string;
  city: string;
  postalCode: string;
}

export interface OrderItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export type OrderStatus = "processing" | "shipped" | "delivered";

export interface DemoOrder {
  id: string;
  trackingCode: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  status: OrderStatus;
  paymentStatus: "not-charged";
  createdAt: string;
}

interface DemoStore {
  users: Map<string, StoredUser>;
  sessions: Map<string, DemoSession>;
  orders: Map<string, DemoOrder>;
}

declare global {
  var lowkeyDemoStore: DemoStore | undefined;
}

function createStore(): DemoStore {
  return {
    users: new Map(),
    sessions: new Map(),
    orders: new Map(),
  };
}

export const demoStore = (globalThis.lowkeyDemoStore ??= createStore());
export const sessionCookieName = "lowkey_demo_session";
const sessionMaxAge = 60 * 60 * 24 * 7;

export function createPasswordHash(password: string, salt = randomBytes(16).toString("hex")) {
  return {
    salt,
    hash: scryptSync(password, salt, 64).toString("hex"),
  };
}

export function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string,
) {
  const actualHash = scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");
  return (
    actualHash.length === expected.length && timingSafeEqual(actualHash, expected)
  );
}

export function toPublicUser(user: StoredUser): DemoUser {
  return { id: user.id, name: user.name, email: user.email };
}

export function getCurrentUser(request: NextRequest): DemoUser | null {
  const token = request.cookies.get(sessionCookieName)?.value;
  if (!token) return null;

  const session = demoStore.sessions.get(token);
  if (!session) return null;
  if (session.expiresAt <= Date.now()) {
    demoStore.sessions.delete(token);
    return null;
  }

  const user = Array.from(demoStore.users.values()).find(
    (candidate) => candidate.id === session.userId,
  );
  return user ? toPublicUser(user) : null;
}

export function createSession(response: NextResponse, userId: string) {
  const token = randomBytes(32).toString("hex");
  demoStore.sessions.set(token, {
    userId,
    expiresAt: Date.now() + sessionMaxAge * 1000,
  });
  response.cookies.set(sessionCookieName, token, {
    httpOnly: true,
    maxAge: sessionMaxAge,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export function deleteSession(request: NextRequest, response: NextResponse) {
  const token = request.cookies.get(sessionCookieName)?.value;
  if (token) demoStore.sessions.delete(token);
  response.cookies.set(sessionCookieName, "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export function createOrderId() {
  return `LK-${randomBytes(5).toString("hex").toUpperCase()}`;
}

export function createTrackingCode() {
  return `LOWKEY-${randomBytes(16).toString("hex").toUpperCase()}`;
}

export function getOrderForUser(orderId: string, userId: string) {
  const order = demoStore.orders.get(orderId);
  return order?.userId === userId ? order : null;
}
