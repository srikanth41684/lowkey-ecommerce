import type {
  DemoOrder,
  DemoUser,
  OrderItem,
  OrderStatus,
  ShippingAddress,
} from "@/lib/demo-store";
import type { Product } from "@/lib/catalog";
import { calculateShipping } from "@/lib/pricing";

interface LocalAccount extends DemoUser {
  passwordHash: string;
  passwordSalt: string;
}

const accountsStorageKey = "lowkey-demo-accounts";
const sessionStorageKey = "lowkey-demo-user-id";
const ordersStorageKey = "lowkey-demo-orders";
const passwordIterations = 210_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readJson(value: string, label: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    throw new Error(`Saved ${label} data is corrupted. Clear this site's local storage and try again.`);
  }
}

function isLocalAccount(value: unknown): value is LocalAccount {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.email === "string" &&
    typeof value.passwordSalt === "string" &&
    /^[\da-f]{32}$/i.test(value.passwordSalt) &&
    typeof value.passwordHash === "string" &&
    /^[\da-f]{64}$/i.test(value.passwordHash)
  );
}

function readAccounts(): LocalAccount[] {
  const saved = localStorage.getItem(accountsStorageKey);
  if (!saved) return [];

  const accounts = readJson(saved, "account");
  if (!Array.isArray(accounts) || !accounts.every(isLocalAccount)) {
    throw new Error("Saved account data is invalid. Clear this site's local storage and try again.");
  }
  return accounts;
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return buffer;
}

async function hashPassword(password: string, salt: Uint8Array) {
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const result = await globalThis.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: toArrayBuffer(salt),
      iterations: passwordIterations,
    },
    key,
    256,
  );
  return bytesToHex(new Uint8Array(result));
}

function hexToBytes(value: string) {
  const bytes = new Uint8Array(value.length / 2);
  for (let index = 0; index < bytes.length; index += 1) {
    bytes[index] = Number.parseInt(value.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

function hashesMatch(left: string, right: string) {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

export async function signUpLocally(
  name: string,
  email: string,
  password: string,
): Promise<DemoUser> {
  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedName.length < 2 || normalizedName.length > 80) {
    throw new Error("Name must be between 2 and 80 characters.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error("Enter a valid email address.");
  }
  if (password.length < 8 || password.length > 128) {
    throw new Error("Password must be 8 to 128 characters.");
  }

  const accounts = readAccounts();
  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error("An account with this email already exists.");
  }

  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const account: LocalAccount = {
    id: globalThis.crypto.randomUUID(),
    name: normalizedName,
    email: normalizedEmail,
    passwordSalt: bytesToHex(salt),
    passwordHash: await hashPassword(password, salt),
  };
  localStorage.setItem(accountsStorageKey, JSON.stringify([...accounts, account]));
  localStorage.setItem(sessionStorageKey, account.id);
  return { id: account.id, name: account.name, email: account.email };
}

export async function signInLocally(
  email: string,
  password: string,
): Promise<DemoUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const account = readAccounts().find(
    (candidate) => candidate.email === normalizedEmail,
  );
  if (!account || !password) {
    throw new Error("Email or password is incorrect.");
  }

  const actualHash = await hashPassword(
    password,
    hexToBytes(account.passwordSalt),
  );
  if (!hashesMatch(account.passwordHash, actualHash)) {
    throw new Error("Email or password is incorrect.");
  }

  localStorage.setItem(sessionStorageKey, account.id);
  return { id: account.id, name: account.name, email: account.email };
}

export function getLocalUser(): DemoUser | null {
  const userId = localStorage.getItem(sessionStorageKey);
  if (!userId) return null;

  const account = readAccounts().find((candidate) => candidate.id === userId);
  if (!account) {
    localStorage.removeItem(sessionStorageKey);
    return null;
  }
  return { id: account.id, name: account.name, email: account.email };
}

export function signOutLocally() {
  localStorage.removeItem(sessionStorageKey);
}

function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) return false;
  return (
    typeof value.productId === "number" &&
    Number.isInteger(value.productId) &&
    value.productId > 0 &&
    typeof value.name === "string" &&
    typeof value.image === "string" &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    value.quantity <= 20
  );
}

function isShippingAddress(value: unknown): value is ShippingAddress {
  if (!isRecord(value)) return false;
  return (
    typeof value.name === "string" &&
    typeof value.phone === "string" &&
    typeof value.addressLine === "string" &&
    typeof value.city === "string" &&
    typeof value.postalCode === "string"
  );
}

function isOrderStatus(value: unknown): value is OrderStatus {
  return value === "processing" || value === "shipped" || value === "delivered";
}

function isDemoOrder(value: unknown): value is DemoOrder {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.trackingCode === "string" &&
    typeof value.userId === "string" &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem) &&
    typeof value.subtotal === "number" &&
    Number.isFinite(value.subtotal) &&
    value.subtotal >= 0 &&
    typeof value.shipping === "number" &&
    Number.isFinite(value.shipping) &&
    value.shipping >= 0 &&
    typeof value.total === "number" &&
    Number.isFinite(value.total) &&
    value.total >= 0 &&
    isShippingAddress(value.shippingAddress) &&
    isOrderStatus(value.status) &&
    value.paymentStatus === "not-charged" &&
    typeof value.createdAt === "string"
  );
}

function readOrders(): DemoOrder[] {
  const saved = localStorage.getItem(ordersStorageKey);
  if (!saved) return [];

  const orders = readJson(saved, "order");
  if (!Array.isArray(orders) || !orders.every(isDemoOrder)) {
    throw new Error("Saved order data is invalid. Clear this site's local storage and try again.");
  }
  return orders;
}

export function getLocalOrders(userId: string): DemoOrder[] {
  return readOrders()
    .filter((order) => order.userId === userId)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export function getLocalOrderForUser(
  orderId: string,
  userId: string,
): DemoOrder | null {
  return (
    readOrders().find(
      (order) => order.id === orderId && order.userId === userId,
    ) ?? null
  );
}

export function getLocalOrderByTrackingCode(
  trackingCode: string,
): DemoOrder | null {
  const normalizedCode = trackingCode.trim().toLowerCase();
  return (
    readOrders().find(
      (order) => order.trackingCode.toLowerCase() === normalizedCode,
    ) ?? null
  );
}

export function createLocalOrder(
  userId: string,
  products: Product[],
  requestedItems: Array<{ productId: number; quantity: number }>,
  address: ShippingAddress,
): DemoOrder {
  const normalizedAddress: ShippingAddress = {
    name: address.name.trim(),
    phone: address.phone.trim(),
    addressLine: address.addressLine.trim(),
    city: address.city.trim(),
    postalCode: address.postalCode.trim(),
  };
  if (
    normalizedAddress.name.length < 2 ||
    normalizedAddress.name.length > 80 ||
    normalizedAddress.phone.length < 7 ||
    normalizedAddress.phone.length > 24 ||
    !/^[0-9+() -]+$/.test(normalizedAddress.phone) ||
    normalizedAddress.addressLine.length < 5 ||
    normalizedAddress.addressLine.length > 160 ||
    normalizedAddress.city.length < 2 ||
    normalizedAddress.city.length > 80 ||
    normalizedAddress.postalCode.length < 3 ||
    normalizedAddress.postalCode.length > 12 ||
    !/^[A-Za-z0-9 -]+$/.test(normalizedAddress.postalCode)
  ) {
    throw new Error("Check the name, phone, address, city, and postal code.");
  }
  if (
    !userId ||
    !Array.isArray(requestedItems) ||
    requestedItems.length === 0 ||
    requestedItems.length > 30
  ) {
    throw new Error("Your bag is empty or contains too many items.");
  }

  const quantities = new Map<number, number>();
  for (const item of requestedItems) {
    if (
      !Number.isInteger(item.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 20
    ) {
      throw new Error("Product quantities must be between 1 and 20.");
    }
    const quantity = (quantities.get(item.productId) ?? 0) + item.quantity;
    if (quantity > 20) {
      throw new Error("A product quantity cannot exceed 20.");
    }
    quantities.set(item.productId, quantity);
  }

  const items: OrderItem[] = [];
  for (const [productId, quantity] of quantities) {
    const product = products.find(
      (candidate) => candidate.id === productId && candidate.status === "active",
    );
    if (!product) {
      throw new Error("A product in your bag is no longer available.");
    }
    items.push({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = calculateShipping(subtotal);
  const existingOrders = readOrders();
  let id = "";
  let trackingCode = "";
  do {
    id = `LK-${randomHex(5).toUpperCase()}`;
  } while (existingOrders.some((order) => order.id === id));
  do {
    trackingCode = `LOWKEY-${randomHex(16).toUpperCase()}`;
  } while (existingOrders.some((order) => order.trackingCode === trackingCode));

  const order: DemoOrder = {
    id,
    trackingCode,
    userId,
    items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    shippingAddress: normalizedAddress,
    status: "processing",
    paymentStatus: "not-charged",
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(ordersStorageKey, JSON.stringify([...existingOrders, order]));
  return order;
}

function randomHex(byteLength: number) {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(byteLength));
  return bytesToHex(bytes);
}
