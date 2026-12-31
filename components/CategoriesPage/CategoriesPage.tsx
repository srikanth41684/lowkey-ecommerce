"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import ProductCard from "../ProductCard";
import { useStore } from "../store/StoreProvider";

export default function CategoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const {
    cartCount,
    categories,
    catalogError,
    catalogLoading,
    productSearch,
    products,
    setProductSearch,
  } = useStore();
  const normalizedSearch = productSearch.trim().toLowerCase();
  const activeCategories = categories.filter(
    (category) => category.status === "active",
  );
  const visibleProducts = products.filter(
    (product) =>
      product.status === "active" &&
      (selectedCategory === "all" ||
        product.category.toLowerCase() ===
          activeCategories
            .find((category) => category.slug === selectedCategory)
            ?.name.toLowerCase()) &&
      (!normalizedSearch ||
        `${product.name} ${product.description} ${product.category}`
          .toLowerCase()
          .includes(normalizedSearch)),
  );
  const currentCategory = activeCategories.find(
    (category) => category.slug === selectedCategory,
  );

  function selectCategory(slug: string) {
    setSelectedCategory(slug);
    window.history.replaceState(
      null,
      "",
      slug === "all" ? "/categories" : `/categories#${slug}`,
    );
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-[1260px] px-5 pb-16 sm:px-7 xl:px-0">
        <section className="relative mt-4 grid overflow-hidden rounded-[24px] bg-[#f4e9e4] sm:mt-8 sm:rounded-[28px] md:min-h-[300px] md:grid-cols-[1fr_0.8fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
              FIND YOUR EVERYDAY ESSENTIALS
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.25rem,9vw,3.5rem)] leading-[0.98] tracking-[-0.05em] text-[#350b17] sm:text-6xl">
              Care for your
              <br />
              <em className="font-normal text-[#986458]">kind of day.</em>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#70645d]">
              Explore simple skincare essentials, from a fresh cleanse to your
              daily glow.
            </p>
          </div>
          <div className="relative min-h-[205px] sm:min-h-[260px] md:min-h-full">
            <Image
              src="/hero-right.png"
              alt="LOWKEY skincare for everyday routines"
              fill
              sizes="(max-width: 767px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>
        </section>

        <section className="pt-12 sm:pt-16" aria-labelledby="category-heading">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
                SHOP BY NEED
              </p>
              <h2
                id="category-heading"
                className="mt-2 font-serif text-3xl text-[#4A0718] sm:text-4xl"
              >
                Explore our categories
              </h2>
            </div>
            <p className="text-sm text-[#77716C]">
              {catalogLoading
                ? "Loading categories…"
                : `${activeCategories.length} ways to build your routine`}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {catalogError ? (
              <p className="text-sm text-red-800 sm:col-span-2 lg:col-span-3" role="alert">
                Categories could not be loaded: {catalogError}
              </p>
            ) : catalogLoading ? (
              <p className="text-sm text-[#77716C] sm:col-span-2 lg:col-span-3" role="status">
                Loading categories…
              </p>
            ) : activeCategories.map((category, index) => (
              <button
                key={category.id}
                id={category.slug}
                type="button"
                aria-pressed={selectedCategory === category.slug}
                onClick={() => selectCategory(category.slug)}
                className={`group overflow-hidden rounded-[22px] border bg-[#f4e9e4] p-3 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0718] ${
                  selectedCategory === category.slug
                    ? "border-[#4A0718] shadow-md"
                    : "border-transparent"
                }`}
              >
                <div className="relative h-48 overflow-hidden rounded-[16px] bg-white sm:h-52">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium tracking-wide text-[#4A0718]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pb-2 pt-4">
                  <span>
                    <span className="block font-serif text-2xl text-[#4A0718]">
                      {category.name}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#77716C]">
                      {category.description}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#4A0718] text-lg text-[#4A0718] transition-colors group-hover:bg-[#4A0718] group-hover:text-white"
                  >
                    ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section
          id="products"
          className="scroll-mt-8 pt-14 sm:pt-20"
          aria-labelledby="products-heading"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
                A GOOD PLACE TO START
              </p>
              <h2
                id="products-heading"
                className="mt-2 font-serif text-3xl text-[#4A0718] sm:text-4xl"
              >
                {normalizedSearch
                  ? `Search results for “${productSearch.trim()}”`
                  : currentCategory
                    ? currentCategory.name
                    : "Customer favourites"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={selectedCategory === "all"}
                onClick={() => selectCategory("all")}
                className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                  selectedCategory === "all"
                    ? "border-[#4A0718] bg-[#4A0718] text-white"
                    : "border-[#d7c7bf] text-[#4A0718] hover:bg-[#f4e9e4]"
                }`}
              >
                All
              </button>
              {activeCategories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  aria-pressed={selectedCategory === category.slug}
                  onClick={() => selectCategory(category.slug)}
                  className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                    selectedCategory === category.slug
                      ? "border-[#4A0718] bg-[#4A0718] text-white"
                      : "border-[#d7c7bf] text-[#4A0718] hover:bg-[#f4e9e4]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {cartCount > 0 && (
            <p className="mb-5 text-sm text-[#4A0718]" role="status">
              Bag: {cartCount} {cartCount === 1 ? "item" : "items"}
            </p>
          )}
          {catalogError ? (
            <p className="text-sm text-red-800" role="alert">
              Products could not be loaded: {catalogError}
            </p>
          ) : catalogLoading ? (
            <p className="text-sm text-[#77716C]" role="status">
              Loading products…
            </p>
          ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : normalizedSearch ? (
            <div className="rounded-[22px] bg-[#f4e9e4] px-6 py-10 text-center sm:py-14">
              <h3 className="font-serif text-2xl text-[#4A0718]">
                No products found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77716C]">
                Try a different search or browse all of our favourites.
              </p>
              <button
                type="button"
                onClick={() => setProductSearch("")}
                className="mt-5 rounded-full bg-[#4A0718] px-5 py-3 text-sm text-white transition-colors hover:bg-[#651a2c]"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="rounded-[22px] bg-[#f4e9e4] px-6 py-10 text-center sm:py-14">
              <h3 className="font-serif text-2xl text-[#4A0718]">
                This collection is growing
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77716C]">
                We don&apos;t have products to show in {currentCategory?.name}{" "}
                just yet. Explore our current favourites in the meantime.
              </p>
              <button
                type="button"
                onClick={() => selectCategory("all")}
                className="mt-5 rounded-full bg-[#4A0718] px-5 py-3 text-sm text-white transition-colors hover:bg-[#651a2c]"
              >
                Browse all favourites
              </button>
            </div>
          )}
        </section>

        <div className="mt-12 text-center">
          <Link
            href="/story"
            className="text-sm text-[#4A0718] underline underline-offset-4"
          >
            Get to know LOWKEY
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
