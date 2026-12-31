"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { useStore } from "../store/StoreProvider";
import { requestJson } from "@/lib/client-api";
import { calculateShipping } from "@/lib/pricing";

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    authError,
    authLoading,
    cartItems,
    cartReady,
    catalogError,
    catalogLoading,
    clearCart,
    user,
  } = useStore();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shipping = calculateShipping(subtotal);

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      const result = await requestJson<{
        order: { id: string; trackingCode: string };
      }>("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map(({ productId, quantity }) => ({
            productId,
            quantity,
          })),
          shippingAddress: {
            name: formData.get("name"),
            phone: formData.get("phone"),
            addressLine: formData.get("addressLine"),
            city: formData.get("city"),
            postalCode: formData.get("postalCode"),
          },
        }),
      });
      clearCart();
      router.push(`/orders/${encodeURIComponent(result.order.id)}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your order could not be placed.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto min-h-[58vh] max-w-[1260px] px-5 py-10 sm:px-7 sm:py-14">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
          SAFE, SIMPLE, LOWKEY
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#4A0718] sm:text-5xl">
          Checkout
        </h1>

        {authLoading || !cartReady || catalogLoading ? (
          <p className="mt-8 text-sm text-[#77716C]" role="status">
            Preparing checkout…
          </p>
        ) : catalogError ? (
          <p className="mt-8 text-sm text-red-800" role="alert">
            Products could not be loaded: {catalogError}
          </p>
        ) : !user ? (
          <div className="mt-8 max-w-xl rounded-[22px] bg-[#f4e9e4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-[#4A0718]">
              Sign in to place your order
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#77716C]">
              Your bag will be saved while you sign in or create an account.
            </p>
            {authError && (
              <p className="mt-3 text-sm text-red-800" role="alert">
                {authError}
              </p>
            )}
            <Link
              className="mt-5 inline-flex min-h-11 items-center rounded-md bg-[#4A0718] px-5 text-sm text-white hover:bg-[#651a2c]"
              href="/login?next=%2Fcheckout"
            >
              Sign in to continue
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="mt-8 rounded-[22px] bg-[#f4e9e4] p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-[#4A0718]">
              Your bag is empty
            </h2>
            <Link
              className="mt-5 inline-flex min-h-11 items-center rounded-md bg-[#4A0718] px-5 text-sm text-white hover:bg-[#651a2c]"
              href="/categories"
            >
              Browse categories
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
            <form
              className="grid gap-4 rounded-[22px] bg-[#f4e9e4] p-5 sm:p-8"
              onSubmit={placeOrder}
            >
              <div>
                <h2 className="font-serif text-2xl text-[#4A0718]">
                  Delivery details
                </h2>
                <p className="mt-1 text-sm text-[#77716C]">
                  Ordering as {user.email}
                </p>
              </div>

              <label className="grid gap-2 text-sm text-[#4A0718]">
                Full name
                <input
                  autoComplete="name"
                  className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                  defaultValue={user.name}
                  maxLength={80}
                  minLength={2}
                  name="name"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm text-[#4A0718]">
                Phone
                <input
                  autoComplete="tel"
                  className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                  maxLength={24}
                  minLength={7}
                  name="phone"
                  required
                  type="tel"
                />
              </label>
              <label className="grid gap-2 text-sm text-[#4A0718]">
                Address
                <input
                  autoComplete="street-address"
                  className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                  maxLength={160}
                  minLength={5}
                  name="addressLine"
                  required
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-[#4A0718]">
                  City
                  <input
                    autoComplete="address-level2"
                    className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                    maxLength={80}
                    minLength={2}
                    name="city"
                    required
                  />
                </label>
                <label className="grid gap-2 text-sm text-[#4A0718]">
                  Postal code
                  <input
                    autoComplete="postal-code"
                    className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                    maxLength={12}
                    minLength={3}
                    name="postalCode"
                    required
                  />
                </label>
              </div>

              <div className="rounded-lg border border-[#d7c7bf] bg-white/70 p-4">
                <p className="text-sm font-medium text-[#4A0718]">
                  Demo payment
                </p>
                <p className="mt-1 text-xs leading-5 text-[#77716C]">
                  This demo creates an order for testing. No payment details are
                  requested and no money is charged.
                </p>
              </div>

              {error && (
                <p className="text-sm text-red-800" role="alert">
                  {error}
                </p>
              )}
              <button
                className="min-h-12 rounded-md bg-[#4A0718] px-5 text-sm font-medium text-white transition-colors hover:bg-[#651a2c] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={submitting}
                type="submit"
              >
                {submitting ? "Placing order…" : "Place demo order"}
              </button>
            </form>

            <aside className="order-first rounded-[22px] bg-[#f4e9e4] p-5 sm:p-6 lg:order-last">
              <h2 className="font-serif text-2xl text-[#4A0718]">
                Order summary
              </h2>
              <ul className="mt-4 grid gap-3">
                {cartItems.map(({ product, quantity, productId }) => (
                  <li
                    className="flex justify-between gap-4 text-sm text-[#70645d]"
                    key={productId}
                  >
                    <span>
                      {product.name} × {quantity}
                    </span>
                    <span>{formatPrice(product.price * quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid gap-3 border-t border-[#d7c7bf] pt-4 text-sm text-[#70645d]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#231d1b]">
                  <span>Total</span>
                  <span>{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
