"use client";

import Link from "next/link";
import Icon from "../common/Icon";
import ProductCard from "../ProductCard";
import { useStore } from "../store/StoreProvider";

export default function BestSellerSection() {
  const { products, catalogLoading, catalogError } = useStore();
  const bestSellers = products.slice(0, 3);

  return (
    <section className="mx-auto max-w-[1260px] px-4 pt-12 sm:px-6 sm:pt-14 xl:px-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-10">
        <h2 className="mt-3 font-serif text-2xl text-[#4A0718] md:text-5xl">
          Best Sellers
        </h2>
        <Link
          href="/categories"
          className="mt-2 flex items-center gap-2 text-sm text-[#4A0718] underline"
        >
          View All Categories <Icon name="arrow" size={16} />
        </Link>
      </div>

      {catalogError ? (
        <p className="text-sm text-red-800" role="alert">
          Products could not be loaded: {catalogError}
        </p>
      ) : catalogLoading ? (
        <p className="text-sm text-[#77716C]" role="status">
          Loading products…
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
        </div>
      )}
    </section>
  );
}
