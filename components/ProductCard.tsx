"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { useStore } from "./store/StoreProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  return (
    <div className="group rounded-[18px] bg-[#f4e9e4] p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[22px] sm:p-4">
      <Link
        aria-label={`View details for ${product.name}`}
        className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A0718]"
        href={`/products/${product.slug}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
          <Image
            src={product.image}
            alt={product.imageAlt}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            fill
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 50vw, 33vw"
          />

          {product.badge && (
            <span className="absolute left-2 top-2 rounded-full bg-[#FFF8E9] px-2 py-1 text-[9px] text-[#4A0718] sm:left-3 sm:top-3 sm:px-3 sm:text-xs">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="pt-3 sm:pt-4">
        <h3 className="line-clamp-1 font-serif text-lg leading-tight text-[#4A0718] sm:text-xl">
          <Link
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A0718] hover:underline"
            href={`/products/${product.slug}`}
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-2 min-h-9 text-xs leading-[1.15rem] text-[#77716C] sm:min-h-10 sm:text-sm sm:leading-5">
          {product.description}
        </p>

        <div className="mt-3 grid gap-2 sm:mt-5 sm:flex sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0 sm:gap-2">
            <span className="text-xl text-[#111111] sm:text-2xl">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.originalPrice && (
              <span className="text-[10px] text-gray-500 line-through sm:text-sm">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-[10px] sm:text-sm">
            <span
              aria-label={`${product.rating} out of 5 stars`}
              className="tracking-wider text-[#D99A24]"
            >
              ★★★★★
            </span>
            <span className="text-[#9B762B]">{product.rating}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setAdded(addToCart(product.id));
          }}
          className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center gap-1 rounded-full bg-[#4A0718] px-2 text-xs font-medium text-white transition-colors duration-300 hover:bg-[#111111] sm:mt-5 sm:gap-2 sm:py-3 sm:text-sm"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="text-xs font-medium text-[#ffffff] sm:text-sm">
            {added ? "Added to Bag" : "Add to Cart"}
          </span>
        </button>
      </div>
    </div>
  );
}
