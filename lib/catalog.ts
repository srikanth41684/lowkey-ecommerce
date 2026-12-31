export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt: string;
  themeColor: string;
  status: "active" | "inactive";
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt: string;
  price: number;
  originalPrice: number;
  currency: string;
  rating: number;
  reviews: number;
  badge: string;
  category: string;
  status: "active" | "inactive";
}

export const categories: Category[] = [
  {
    id: 1,
    name: "Serums",
    slug: "serums",
    description: "Targeted skincare for healthy, radiant skin.",
    image: "/best-seller1.png",
    imageAlt: "LOWKEY Radiance Serum",
    themeColor: "#4A0718",
    status: "active",
  },
  {
    id: 2,
    name: "Cleansers",
    slug: "cleansers",
    description: "Gentle cleansing for fresh and clean skin.",
    image: "/best-seller2.png",
    imageAlt: "LOWKEY Gentle Cleanser",
    themeColor: "#F8F3EA",
    status: "active",
  },
  {
    id: 3,
    name: "Sun Care",
    slug: "sun-care",
    description: "Everyday sun protection and skin defence.",
    image: "/best-seller3.png",
    imageAlt: "LOWKEY Sun Care SPF 50+",
    themeColor: "#FFF1DC",
    status: "active",
  },
  {
    id: 4,
    name: "Moisturisers",
    slug: "moisturisers",
    description: "Deep hydration for soft and nourished skin.",
    image: "/lowkey_moisturisers.png",
    imageAlt: "LOWKEY moisturisers",
    themeColor: "#F8F3EA",
    status: "active",
  },
  {
    id: 5,
    name: "Body Care",
    slug: "body-care",
    description: "Complete body care for everyday nourishment.",
    image: "/lowkey_body-care.png",
    imageAlt: "LOWKEY body care",
    themeColor: "#4A0718",
    status: "active",
  },
];

export const bestSellers: Product[] = [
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
];
