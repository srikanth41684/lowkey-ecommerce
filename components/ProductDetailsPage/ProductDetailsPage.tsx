"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { requestJson } from "@/lib/client-api";
import type { Product, ProductDetails } from "@/lib/catalog";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import ProductCard from "../ProductCard";
import { useStore } from "../store/StoreProvider";

interface ProductResponse {
  product: ProductDetails;
  similarProducts: Product[];
}

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <span aria-hidden="true" className="tracking-[0.12em] text-[#c18a24]">
      {Array.from({ length: 5 }, (_, index) =>
        index < Math.round(rating) ? "★" : "☆",
      )}
    </span>
  );
}

export default function ProductDetailsPage({ slug }: { slug: string }) {
  const { addToCart, cartError, catalogError, catalogLoading } = useStore();
  const [requestState, setRequestState] = useState<{
    slug: string;
    result: ProductResponse | null;
    loading: boolean;
    error: string;
  }>({ slug: "", result: null, loading: true, error: "" });
  const [addedMessage, setAddedMessage] = useState<{
    productId: number;
    text: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    void requestJson<ProductResponse>(
      `/api/products/${encodeURIComponent(slug)}`,
      { signal: controller.signal },
    )
      .then((response) =>
        setRequestState({
          slug,
          result: response,
          loading: false,
          error: "",
        }),
      )
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setRequestState({
            slug,
            result: null,
            loading: false,
            error:
              requestError instanceof Error
                ? requestError.message
                : "Product details could not be loaded.",
          });
        }
      })

    return () => controller.abort();
  }, [slug]);

  const currentRequest = requestState.slug === slug ? requestState : null;
  const loading = !currentRequest || currentRequest.loading;
  const error = currentRequest?.error ?? "";
  const result = currentRequest?.result ?? null;
  const product = result?.product;

  return (
    <main className="min-h-screen bg-[#fffaf8]">
      <Navbar />
      <div className="mx-auto max-w-[1260px] px-4 pb-16 pt-6 sm:px-7 sm:pt-9 xl:px-0">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#776c66]">
          <Link className="hover:text-[#4A0718]" href="/">
            Home
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <Link className="hover:text-[#4A0718]" href="/categories">
            Categories
          </Link>
          {product && (
            <>
              <span aria-hidden="true" className="px-2">
                /
              </span>
              <span aria-current="page" className="text-[#4A0718]">
                {product.name}
              </span>
            </>
          )}
        </nav>

        {loading ? (
          <p className="min-h-[50vh] py-16 text-sm text-[#77716C]" role="status">
            Loading product details…
          </p>
        ) : error ? (
          <section
            className="grid min-h-[50vh] place-content-center text-center"
            aria-labelledby="product-error-heading"
          >
            <h1
              id="product-error-heading"
              className="font-serif text-3xl text-[#4A0718]"
            >
              Product unavailable
            </h1>
            <p className="mt-3 text-sm text-[#77716C]" role="alert">
              {error}
            </p>
            <Link
              className="mx-auto mt-6 rounded-full bg-[#4A0718] px-5 py-3 text-sm text-white"
              href="/categories"
            >
              Browse categories
            </Link>
          </section>
        ) : product ? (
          <>
            <section className="grid gap-8 md:grid-cols-2 md:items-start md:gap-12">
              <div className="relative mx-auto aspect-square w-full max-w-[610px] overflow-hidden rounded-[24px] bg-[#f4e9e4] sm:rounded-[30px]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-[#fffaf8] px-4 py-2 text-xs font-medium text-[#4A0718]">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="py-1 md:py-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#88645c]">
                  {product.category}
                </p>
                <h1 className="mt-3 font-serif text-4xl leading-tight tracking-[-0.04em] text-[#4A0718] sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#70645d] sm:text-base">
                  {product.description}
                </p>

                <a
                  className="mt-5 inline-flex items-center gap-2 text-sm text-[#4A0718] hover:underline"
                  href="#reviews"
                >
                  <RatingStars rating={product.rating} />
                  <strong>{product.rating.toFixed(1)}</strong>
                  <span className="text-[#77716C]">
                    ({product.reviews.toLocaleString("en-IN")} reviews)
                  </span>
                </a>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-3xl font-medium text-[#231d1b]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-base text-[#8d817a] line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="rounded-full bg-[#f4e9e4] px-3 py-1 text-xs font-medium text-[#4A0718]">
                        Save{" "}
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100,
                        )}
                        %
                      </span>
                    </>
                  )}
                </div>

                <button
                  className="mt-7 min-h-12 w-full rounded-full bg-[#4A0718] px-6 text-sm font-medium text-white transition-colors hover:bg-[#350b17] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0718] disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-md"
                  disabled={catalogLoading || Boolean(catalogError)}
                  type="button"
                  onClick={() => {
                    const added = addToCart(product.id);
                    setAddedMessage(
                      added
                        ? {
                            productId: product.id,
                            text: `${product.name} added to your bag.`,
                          }
                        : null,
                    );
                  }}
                >
                  {catalogLoading ? "Preparing your bag…" : "Add to bag"}
                </button>
                {catalogError && (
                  <p className="mt-3 text-sm text-red-800" role="alert">
                    Your bag is unavailable: {catalogError}
                  </p>
                )}
                {addedMessage?.productId === product.id && (
                  <p className="mt-3 text-sm text-[#41613f]" role="status">
                    {addedMessage.text}{" "}
                    <Link className="underline underline-offset-4" href="/cart">
                      View bag
                    </Link>
                  </p>
                )}
                {cartError && (
                  <p className="mt-3 text-sm text-red-800" role="alert">
                    {cartError}
                  </p>
                )}
                <p className="mt-5 border-t border-[#e9ded7] pt-5 text-xs leading-6 text-[#77716C]">
                  Thoughtfully chosen for everyday routines. Free delivery on
                  orders over ₹2,000.
                </p>
              </div>
            </section>

            <section
              className="mt-14 grid gap-10 border-t border-[#e9ded7] py-10 sm:mt-20 sm:grid-cols-2 sm:gap-14 sm:py-14"
              aria-labelledby="about-product-heading"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
                  MADE FOR YOUR ROUTINE
                </p>
                <h2
                  id="about-product-heading"
                  className="mt-3 font-serif text-3xl text-[#4A0718] sm:text-4xl"
                >
                  About this product
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#70645d]">
                  {product.about}
                </p>
                <h3 className="mt-7 text-sm font-semibold text-[#4A0718]">
                  Why you&apos;ll love it
                </h3>
                <ul className="mt-3 grid gap-3">
                  {product.benefits.map((benefit) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-[#70645d]"
                      key={benefit}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-[#986458]"
                      >
                        ✓
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[22px] bg-[#f4e9e4] p-6 sm:p-8">
                <h3 className="font-serif text-2xl text-[#4A0718]">
                  How to use
                </h3>
                <ol className="mt-5 grid gap-4">
                  {product.howToUse.map((step, index) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-[#70645d]"
                      key={step}
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-xs font-medium text-[#4A0718]">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section
              id="reviews"
              className="scroll-mt-28 border-t border-[#e9ded7] py-10 sm:py-14"
              aria-labelledby="reviews-heading"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
                    THE LOWKEY COMMUNITY
                  </p>
                  <h2
                    id="reviews-heading"
                    className="mt-3 font-serif text-3xl text-[#4A0718] sm:text-4xl"
                  >
                    Reviews &amp; ratings
                  </h2>
                  <p className="mt-2 text-xs text-[#77716C]">
                    Example reviews from this demo catalog.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f4e9e4] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-4xl text-[#4A0718]">
                      {product.rating.toFixed(1)}
                    </span>
                    <span>
                      <span className="block">
                        <RatingStars rating={product.rating} />
                      </span>
                      <span className="mt-1 block text-xs text-[#77716C]">
                        {product.reviews.toLocaleString("en-IN")} ratings
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {product.customerReviews.map((review) => (
                  <article
                    className="rounded-[18px] border border-[#e9ded7] bg-white p-5 sm:p-6"
                    key={review.id}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <RatingStars rating={review.rating} />
                      <span className="text-xs text-[#77716C]">
                        {review.reviewer}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#4A0718]">
                      {review.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#70645d]">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {result.similarProducts.length > 0 && (
              <section
                className="border-t border-[#e9ded7] pt-10 sm:pt-14"
                aria-labelledby="similar-products-heading"
              >
                <div className="mb-6">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
                    KEEP EXPLORING
                  </p>
                  <h2
                    id="similar-products-heading"
                    className="mt-3 font-serif text-3xl text-[#4A0718] sm:text-4xl"
                  >
                    You might also like
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                  {result.similarProducts.map((similarProduct) => (
                    <ProductCard
                      key={similarProduct.id}
                      product={similarProduct}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : null}
      </div>
      <Footer />
    </main>
  );
}
