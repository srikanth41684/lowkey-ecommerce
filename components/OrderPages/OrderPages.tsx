"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { useStore } from "../store/StoreProvider";
import {
  getLocalOrderByTrackingCode,
  getLocalOrderForUser,
  getLocalOrders,
} from "@/lib/local-demo-store";
import type {
  DemoOrder,
  OrderItem,
  OrderStatus,
} from "@/lib/demo-store";

type PublicOrder = Omit<DemoOrder, "userId">;

interface TrackedOrder {
  id: string;
  trackingCode: string;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function OrderProgress({ status }: { status: OrderStatus }) {
  const currentStep =
    status === "delivered" ? 3 : status === "shipped" ? 2 : 1;
  const steps = ["Order placed", "Preparing", "Shipped", "Delivered"];

  return (
    <ol className="grid gap-3 sm:grid-cols-4">
      {steps.map((step, index) => (
        <li
          className={`flex items-center gap-2 text-xs ${
            index <= currentStep ? "text-[#4A0718]" : "text-[#9a8a82]"
          }`}
          key={step}
        >
          <span
            aria-hidden="true"
            className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border ${
              index <= currentStep
                ? "border-[#4A0718] bg-[#4A0718] text-white"
                : "border-[#d7c7bf] bg-white"
            }`}
          >
            {index <= currentStep ? "✓" : index + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}

function OrderItemList({ items }: { items: OrderItem[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li
          className="flex items-center gap-3 rounded-xl bg-white/70 p-3"
          key={item.productId}
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
            <Image alt={item.name} className="object-cover" fill sizes="56px" src={item.image} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#4A0718]">
              {item.name}
            </p>
            <p className="mt-1 text-xs text-[#77716C]">
              Quantity: {item.quantity}
            </p>
          </div>
          <strong className="text-sm text-[#231d1b]">
            {formatPrice(item.price * item.quantity)}
          </strong>
        </li>
      ))}
    </ul>
  );
}

export function OrdersPage() {
  const { authError, authLoading, user } = useStore();
  const [orders, setOrders] = useState<PublicOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    void Promise.resolve()
      .then(() => {
        if (!active) return;
        setLoading(true);
        setError("");
        setOrders(user ? getLocalOrders(user.id) : []);
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Your orders could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authLoading, user]);

  return (
    <main>
      <Navbar />
      <section className="mx-auto min-h-[58vh] max-w-[1260px] px-5 py-10 sm:px-7 sm:py-14">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
          YOUR LOWKEY ACCOUNT
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#4A0718] sm:text-5xl">
          Your orders
        </h1>
        {authLoading ? (
          <p className="mt-8 text-sm text-[#77716C]" role="status">
            Checking your account…
          </p>
        ) : !user ? (
          <div className="mt-8 rounded-[22px] bg-[#f4e9e4] p-6">
            <p className="text-sm text-[#70645d]" role={authError ? "alert" : undefined}>
              {authError || "Sign in to view orders from this demo session."}
            </p>
            {!authError && (
            <Link
              className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#4A0718] px-5 text-sm text-white"
              href="/login?next=%2Forders"
            >
              Sign in
            </Link>
            )}
          </div>
        ) : loading ? (
          <p className="mt-8 text-sm text-[#77716C]" role="status">
            Loading your orders…
          </p>
        ) : error ? (
          <p className="mt-8 text-sm text-red-800" role="alert">
            {error}
          </p>
        ) : orders.length === 0 ? (
          <div className="mt-8 rounded-[22px] bg-[#f4e9e4] p-6">
            <p className="font-serif text-2xl text-[#4A0718]">
              No orders yet
            </p>
            <p className="mt-2 text-sm text-[#77716C]">
              Your next feel-good routine starts with a browse.
            </p>
            <Link
              className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#4A0718] px-5 text-sm text-white"
              href="/categories"
            >
              Explore categories
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4">
            {orders.map((order) => (
              <article
                className="grid gap-4 rounded-[20px] bg-[#f4e9e4] p-5 sm:grid-cols-[1fr_auto] sm:items-center"
                key={order.id}
              >
                <div>
                  <p className="text-xs text-[#77716C]">
                    {formatDate(order.createdAt)}
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-[#4A0718]">
                    Order {order.id}
                  </h2>
                  <p className="mt-1 text-sm text-[#70645d]">
                    {order.items.length}{" "}
                    {order.items.length === 1 ? "product" : "products"} ·{" "}
                    {formatPrice(order.total)} · {order.status}
                  </p>
                </div>
                <Link
                  className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#4A0718] px-4 text-sm text-[#4A0718] hover:bg-white"
                  href={`/orders/${encodeURIComponent(order.id)}`}
                >
                  Order details
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}

export function OrderDetailsPage({ orderId }: { orderId: string }) {
  const { authError, authLoading, user } = useStore();
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    void Promise.resolve()
      .then(() => {
        if (!active) return;
        setLoading(true);
        setError("");
        const savedOrder = user
          ? getLocalOrderForUser(orderId, user.id)
          : null;
        if (!savedOrder) {
          setOrder(null);
          if (user) setError("Order not found in this browser.");
          return;
        }
        const { userId: _userId, ...publicOrder } = savedOrder;
        void _userId;
        setOrder(publicOrder);
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Order details could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authLoading, orderId, user]);

  return (
    <main>
      <Navbar />
      <section className="mx-auto min-h-[58vh] max-w-[1000px] px-5 py-10 sm:px-7 sm:py-14">
        <Link className="text-sm text-[#4A0718] underline" href="/orders">
          ← Back to orders
        </Link>
        <h1 className="mt-4 font-serif text-4xl text-[#4A0718]">
          Order details
        </h1>
        {authLoading || (user && loading) ? (
          <p className="mt-6 text-sm text-[#77716C]" role="status">
            Loading order…
          </p>
        ) : !user ? (
          <p className="mt-6 text-sm text-[#70645d]" role={authError ? "alert" : undefined}>
            {authError || (
              <>
            <Link
              className="text-[#4A0718] underline"
              href={`/login?next=${encodeURIComponent(`/orders/${orderId}`)}`}
            >
              Sign in
            </Link>{" "}
            to view this order.
              </>
            )}
          </p>
        ) : error ? (
          <p className="mt-6 text-sm text-red-800" role="alert">
            {error}
          </p>
        ) : order ? (
          <div className="mt-6 grid min-w-0 gap-5">
            <section className="min-w-0 rounded-[20px] bg-[#f4e9e4] p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#77716C]">
                    Placed {formatDate(order.createdAt)}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl text-[#4A0718]">
                    {order.id}
                  </h2>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs capitalize text-[#4A0718]">
                  {order.status}
                </span>
              </div>
              <div className="mt-6">
                <OrderProgress status={order.status} />
              </div>
            </section>

            <div className="grid min-w-0 gap-5 md:grid-cols-[1fr_300px]">
              <section className="min-w-0 rounded-[20px] bg-[#f4e9e4] p-5 sm:p-7">
                <h2 className="mb-4 font-serif text-2xl text-[#4A0718]">
                  Items
                </h2>
                <OrderItemList items={order.items} />
              </section>
              <aside className="grid min-w-0 content-start gap-5">
                <section className="min-w-0 rounded-[20px] bg-[#f4e9e4] p-5">
                  <h2 className="font-serif text-xl text-[#4A0718]">
                    Delivery
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#70645d]">
                    {order.shippingAddress.name}
                    <br />
                    {order.shippingAddress.addressLine}
                    <br />
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.postalCode}
                    <br />
                    {order.shippingAddress.phone}
                  </p>
                  <p className="mt-3 text-xs text-[#77716C]">
                    Tracking code:{" "}
                    <strong className="break-all text-[#4A0718]">
                      {order.trackingCode}
                    </strong>
                  </p>
                  <Link
                    className="mt-4 inline-flex text-sm text-[#4A0718] underline"
                    href={`/track/${encodeURIComponent(order.trackingCode)}`}
                  >
                    Track this order
                  </Link>
                </section>
                <section className="min-w-0 rounded-[20px] bg-[#f4e9e4] p-5">
                  <h2 className="font-serif text-xl text-[#4A0718]">
                    Payment summary
                  </h2>
                  <div className="mt-3 grid gap-2 text-sm text-[#70645d]">
                    <p className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatPrice(order.subtotal)}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Shipping</span>
                      <span>
                        {order.shipping ? formatPrice(order.shipping) : "Free"}
                      </span>
                    </p>
                    <p className="flex justify-between border-t border-[#d7c7bf] pt-3 font-semibold text-[#231d1b]">
                      <span>Total</span>
                      <span>{formatPrice(order.total)}</span>
                    </p>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-[#77716C]">
                    Demo order. No payment was collected.
                  </p>
                </section>
              </aside>
            </div>
          </div>
        ) : null}
      </section>
      <Footer />
    </main>
  );
}

export function TrackOrderPage({
  initialCode = "",
}: {
  initialCode?: string;
}) {
  const [trackingCode, setTrackingCode] = useState(initialCode);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [loading, setLoading] = useState(Boolean(initialCode));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialCode) return;
    let active = true;
    void Promise.resolve()
      .then(() => {
        if (!active) return;
        setLoading(true);
        setError("");
        const savedOrder = getLocalOrderByTrackingCode(initialCode);
        if (!savedOrder) {
          throw new Error("We couldn't find an order with that tracking code in this browser.");
        }
        setOrder({
          id: savedOrder.id,
          trackingCode: savedOrder.trackingCode,
          status: savedOrder.status,
          createdAt: savedOrder.createdAt,
          items: savedOrder.items,
        });
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Tracking information could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialCode]);

  async function trackOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const savedOrder = getLocalOrderByTrackingCode(trackingCode);
      if (!savedOrder) {
        throw new Error("We couldn't find an order with that tracking code in this browser.");
      }
      setOrder({
        id: savedOrder.id,
        trackingCode: savedOrder.trackingCode,
        status: savedOrder.status,
        createdAt: savedOrder.createdAt,
        items: savedOrder.items,
      });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Tracking information could not be loaded.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto min-h-[58vh] max-w-[1000px] px-5 py-10 sm:px-7 sm:py-14">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
          DELIVERY UPDATES
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#4A0718] sm:text-5xl">
          Track your order
        </h1>
        <form
          className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={trackOrder}
        >
          <label className="sr-only" htmlFor="tracking-code">
            Tracking code
          </label>
          <input
            autoCapitalize="characters"
            className="min-h-12 flex-1 rounded-md border border-[#d7c7bf] bg-white px-4 text-sm uppercase text-[#231d1b]"
            id="tracking-code"
            onChange={(event) => setTrackingCode(event.target.value)}
            placeholder="Enter your tracking code"
            required
            value={trackingCode}
          />
          <button
            className="min-h-12 rounded-md bg-[#4A0718] px-6 text-sm font-medium text-white hover:bg-[#651a2c] disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? "Checking…" : "Track order"}
          </button>
        </form>
        <p className="mt-3 text-xs text-[#77716C]">
          You can find the tracking code in your order details.
        </p>
        {error && (
          <p className="mt-5 text-sm text-red-800" role="alert">
            {error}
          </p>
        )}
        {loading && (
          <p className="mt-5 text-sm text-[#77716C]" role="status">
            Looking up your delivery…
          </p>
        )}
        {order && (
          <section className="mt-8 rounded-[22px] bg-[#f4e9e4] p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#77716C]">Tracking code</p>
                <h2 className="mt-1 break-all font-serif text-2xl text-[#4A0718]">
                  {order.trackingCode}
                </h2>
                <p className="mt-1 text-xs text-[#77716C]">
                  Order {order.id} · placed {formatDate(order.createdAt)}
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs capitalize text-[#4A0718]">
                {order.status}
              </span>
            </div>
            <div className="mt-7">
              <OrderProgress status={order.status} />
            </div>
            <div className="mt-7">
              <h3 className="mb-3 font-serif text-xl text-[#4A0718]">
                In this order
              </h3>
              <OrderItemList items={order.items} />
            </div>
            <p className="mt-5 text-xs leading-5 text-[#77716C]">
              Tracking is simulated for this demo storefront; order status
              updates are not connected to a carrier.
            </p>
          </section>
        )}
      </section>
      <Footer />
    </main>
  );
}
