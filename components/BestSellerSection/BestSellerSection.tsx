"use client";

import Link from "next/link";
import Icon from "../common/Icon";
import ProductCard from "../ProductCard";
import { bestSellers } from "../data/catalog";

export default function BestSellerSection() {
  const handleAddToCart = (product: (typeof bestSellers)[number]) => {
    console.log("Added to cart:", product);
  };

  return (
    <section className="mx-auto max-w-[1260px] pt-[50px]">
      <div className="mb-10 flex items-center justify-between">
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
