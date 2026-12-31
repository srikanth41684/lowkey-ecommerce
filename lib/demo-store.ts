import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { getDatabase } from "@netlify/database";
import type { NextRequest, NextResponse } from "next/server";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
}

export interface StoredUser extends DemoUser {
  passwordHash: string;
  passwordSalt: string;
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
  orders: Map<string, DemoOrder>;
}

declare global {
  var lowkeyDemoStore: DemoStore | undefined;
}

function createStore(): DemoStore {
  return {
    orders: new Map(),
  };
}

export const demoStore = (globalThis.lowkeyDemoStore ??= createStore());
export const sessionCookieName = "lowkey_demo_session";
const sessionMaxAge = 60 * 60 * 24 * 7;
let database: ReturnType<typeof getDatabase> | undefined;

function getDemoDatabase() {
  if (database) return database;

  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    throw new Error("DATABASE_URL must be configured to use authentication.");
  }

  database = getDatabase({ connectionString });
  return database;
}

function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createStoredUser(user: StoredUser) {
  const rows = await getDemoDatabase().sql<{ id: string }>`
    INSERT INTO lowkey_demo_users
      (id, name, email, password_hash, password_salt)
    VALUES
      (${user.id}, ${user.name}, ${user.email}, ${user.passwordHash}, ${user.passwordSalt})
    ON CONFLICT (email) DO NOTHING
    RETURNING id
  `;
  return rows.length === 1;
}

export async function getStoredUserByEmail(email: string) {
  const rows = await getDemoDatabase().sql<StoredUser>`
    SELECT
      id,
      name,
      email,
      password_hash AS "passwordHash",
      password_salt AS "passwordSalt"
    FROM lowkey_demo_users
    WHERE email = ${email}
    LIMIT 1
  `;
  return rows[0] ?? null;
}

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

export async function getCurrentUser(
  request: NextRequest,
): Promise<DemoUser | null> {
  const token = request.cookies.get(sessionCookieName)?.value;
  if (!token) return null;

  const tokenHash = hashSessionToken(token);
  const db = getDemoDatabase();
  const rows = await db.sql<DemoUser>`
    SELECT users.id, users.name, users.email
    FROM lowkey_demo_sessions AS sessions
    INNER JOIN lowkey_demo_users AS users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ${tokenHash}
      AND sessions.expires_at > NOW()
    LIMIT 1
  `;

  if (rows[0]) return rows[0];

  await db.sql`
    DELETE FROM lowkey_demo_sessions
    WHERE token_hash = ${tokenHash}
      AND expires_at <= NOW()
  `;
  return null;
}

export async function createSession(response: NextResponse, userId: string) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + sessionMaxAge * 1000).toISOString();
  await getDemoDatabase().sql`
    INSERT INTO lowkey_demo_sessions (token_hash, user_id, expires_at)
    VALUES (${hashSessionToken(token)}, ${userId}, ${expiresAt})
  `;
  response.cookies.set(sessionCookieName, token, {
    httpOnly: true,
    maxAge: sessionMaxAge,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function deleteSession(
  request: NextRequest,
  response: NextResponse,
) {
  const token = request.cookies.get(sessionCookieName)?.value;
  if (token) {
    await getDemoDatabase().sql`
      DELETE FROM lowkey_demo_sessions
      WHERE token_hash = ${hashSessionToken(token)}
    `;
  }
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
