"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { useStore } from "../store/StoreProvider";
import { calculateShipping } from "@/lib/pricing";

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CartPage() {
  const {
    cartError,
    cartItems,
    cartReady,
    catalogError,
    cartCount,
    catalogLoading,
    removeFromCart,
    setCartQuantity,
  } = useStore();
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shipping = calculateShipping(subtotal);

  return (
    <main>
      <Navbar />
      <section className="mx-auto min-h-[58vh] max-w-[1260px] px-5 py-10 sm:px-7 sm:py-14">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
          YOUR EVERYDAY ESSENTIALS
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h1 className="font-serif text-4xl text-[#4A0718] sm:text-5xl">
            Your bag
          </h1>
          <p className="text-sm text-[#77716C]">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </p>
        </div>

        {cartError && (
          <p className="mt-5 text-sm text-red-800" role="alert">
            {cartError}
          </p>
        )}
        {!cartReady || catalogLoading ? (
          <p className="mt-8 text-sm text-[#77716C]" role="status">
            Loading your bag…
          </p>
        ) : catalogError ? (
          <p className="mt-8 text-sm text-red-800" role="alert">
            Products could not be loaded: {catalogError}
          </p>
        ) : cartItems.length === 0 ? (
          <div className="mt-8 rounded-[22px] bg-[#f4e9e4] px-6 py-12 text-center">
            <h2 className="font-serif text-2xl text-[#4A0718]">
              Your bag is taking a breather
            </h2>
            <p className="mt-2 text-sm text-[#77716C]">
              Find a few feel-good essentials to get started.
            </p>
            <Link
              className="mt-5 inline-flex min-h-11 items-center rounded-md bg-[#4A0718] px-5 text-sm text-white hover:bg-[#651a2c]"
              href="/categories"
            >
              Explore categories
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="grid content-start gap-4">
              {cartItems.map(({ product, quantity, productId }) => (
                <article
                  className="grid grid-cols-[92px_1fr] gap-4 rounded-[18px] bg-[#f4e9e4] p-3 sm:grid-cols-[120px_1fr] sm:p-4"
                  key={productId}
                >
                  <div className="relative min-h-[110px] overflow-hidden rounded-xl bg-white sm:min-h-[130px]">
                    <Image
                      alt={product.imageAlt}
                      className="object-cover"
                      fill
                      sizes="120px"
                      src={product.image}
                    />
                  </div>
                  <div className="flex min-w-0 flex-col justify-between gap-3 py-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-serif text-xl text-[#4A0718]">
                          {product.name}
                        </h2>
                        <p className="mt-1 text-xs text-[#77716C]">
                          {product.category}
                        </p>
                      </div>
                      <strong className="shrink-0 text-sm text-[#231d1b]">
                        {formatPrice(product.price * quantity)}
                      </strong>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className="inline-flex items-center rounded-full border border-[#d7c7bf] bg-white"
                        aria-label={`Quantity for ${product.name}`}
                      >
                        <button
                          aria-label={`Decrease ${product.name} quantity`}
                          className="grid h-9 w-9 place-items-center text-lg text-[#4A0718] disabled:opacity-40"
                          disabled={quantity <= 1}
                          onClick={() =>
                            setCartQuantity(productId, quantity - 1)
                          }
                          type="button"
                        >
                          −
                        </button>
                        <span className="min-w-7 text-center text-sm">
                          {quantity}
                        </span>
                        <button
                          aria-label={`Increase ${product.name} quantity`}
                          className="grid h-9 w-9 place-items-center text-lg text-[#4A0718] disabled:opacity-40"
                          disabled={quantity >= 20}
                          onClick={() =>
                            setCartQuantity(productId, quantity + 1)
                          }
                          type="button"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-xs text-[#7d433f] underline underline-offset-4"
                        onClick={() => removeFromCart(productId)}
                        type="button"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-[20px] bg-[#f4e9e4] p-5 sm:p-6">
              <h2 className="font-serif text-2xl text-[#4A0718]">
                Order summary
              </h2>
              <div className="mt-5 grid gap-3 text-sm text-[#70645d]">
                <div className="flex justify-between gap-4">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="mt-2 flex justify-between gap-4 border-t border-[#d7c7bf] pt-4 font-semibold text-[#231d1b]">
                  <span>Total</span>
                  <span>{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>
              {subtotal < 2000 && (
                <p className="mt-4 text-xs leading-5 text-[#77716C]">
                  Add {formatPrice(2000 - subtotal)} more for free shipping.
                </p>
              )}
              <Link
                className="mt-5 flex min-h-12 items-center justify-center rounded-md bg-[#4A0718] px-5 text-sm font-medium text-white transition-colors hover:bg-[#651a2c]"
                href="/checkout"
              >
                Continue to checkout
              </Link>
              <p className="mt-3 text-center text-xs leading-5 text-[#77716C]">
                Demo checkout only. No payment is collected.
              </p>
            </aside>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
