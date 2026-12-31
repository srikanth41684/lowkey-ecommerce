"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "./data/catalog";

export default function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product) => void;
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group rounded-[22px] bg-[#f4e9e4] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative overflow-hidden rounded-xl">
        <Image
          src={product.image}
          alt={product.imageAlt}
          className="h-[220px] w-full object-fill transition-transform duration-500 group-hover:scale-105 sm:h-[240px]"
          width={400}
          height={240}
        />
        {/* <img
          src={product.image}
          alt={product.name}
          className="h-[230px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        /> */}

        {/* New Badge */}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#FFF8E9] px-3 py-1 text-xs text-[#4A0718]">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="pt-4">
        <h3 className="font-serif text-xl text-[#4A0718]">{product.name}</h3>

        <p className="mt-1 text-sm text-[#77716C]">{product.description}</p>

        {/* Price and Rating */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl text-[#111111]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-sm">
            <span className="tracking-wider text-[#D99A24]">★★★★★</span>
            <span className="text-[#9B762B]">{product.rating}</span>
          </div>
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => onAddToCart?.(product)}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A0718] py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#111111]"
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
          <span className="text-sm font-medium text-[#ffffff]">Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
