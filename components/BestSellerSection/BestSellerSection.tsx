"use client";

import Link from "next/link";
import Icon from "../common/Icon";
import ProductCard from "../ProductCard";

export const bestSellers = {
  success: true,
  message: "Best sellers fetched successfully",
  data: [
    {
      id: 1,
      name: "Radiance Serum",
      slug: "radiance-serum",
      description: "Reveal your natural glow with every drop.",
      image: "/best-seller1.png",
      imageAlt: "LOWKEY Radiance Serum",
      price: 1299,
      originalPrice: 1599,
      currency: "INR",
      rating: 4.8,
      reviews: 12000,
      badge: "Best Seller",
      category: "Serums",
      status: "active",
    },
    {
      id: 2,
      name: "Gentle Cleanser",
      slug: "gentle-cleanser",
      description: "Purify and refresh your skin gently.",
      image: "/best-seller2.png",
      imageAlt: "LOWKEY Gentle Cleanser",
      price: 999,
      originalPrice: 1299,
      currency: "INR",
      rating: 4.7,
      reviews: 8000,
      badge: "Best Seller",
      category: "Cleansers",
      status: "active",
    },
    {
      id: 3,
      name: "Sun Care SPF 50+",
      slug: "sun-care-spf-50",
      description: "Shield your skin from harmful UV rays.",
      image: "/best-seller3.png",
      imageAlt: "LOWKEY Sun Care SPF 50+",
      price: 1199,
      originalPrice: 1499,
      currency: "INR",
      rating: 4.8,
      reviews: 6000,
      badge: "Best Seller",
      category: "Sun Care",
      status: "active",
    },
  ],
};

export default function BestSellerSection() {
  const handleAddToCart = (product: any) => {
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
        {bestSellers.data.map((product) => (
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
