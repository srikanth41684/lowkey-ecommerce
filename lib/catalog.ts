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

export interface ProductReview {
  id: string;
  reviewer: string;
  rating: number;
  title: string;
  comment: string;
}

export interface ProductDetailContent {
  about: string;
  benefits: string[];
  howToUse: string[];
  customerReviews: ProductReview[];
}

export type ProductDetails = Product & ProductDetailContent;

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

export const productDetailsBySlug: Record<string, ProductDetailContent> = {
  "radiance-serum": {
    about:
      "A lightweight serum for a simple, glow-focused routine. Its fluid texture layers comfortably under moisturiser and sunscreen.",
    benefits: [
      "Lightweight feel that layers easily",
      "Adds a fresh, dewy-looking finish",
      "Simple to include in a morning or evening routine",
    ],
    howToUse: [
      "Apply 2–3 drops to clean, dry skin.",
      "Pat gently over your face and neck, avoiding the eye area.",
      "Follow with moisturiser; apply sunscreen during the day.",
    ],
    customerReviews: [
      {
        id: "radiance-review-1",
        reviewer: "Asha",
        rating: 5,
        title: "Easy to layer",
        comment:
          "Lightweight and easy to layer into my morning routine. My skin looks fresh without feeling sticky.",
      },
      {
        id: "radiance-review-2",
        reviewer: "Meera",
        rating: 4,
        title: "A simple glow step",
        comment:
          "A comfortable little step that fits well under my moisturiser.",
      },
    ],
  },
  "gentle-cleanser": {
    about:
      "A straightforward daily cleanser that lifts away the day's buildup and rinses clean, leaving your routine feeling uncomplicated.",
    benefits: [
      "A gentle first step for your daily routine",
      "Rinses clean without a heavy after-feel",
      "Easy to use morning and evening",
    ],
    howToUse: [
      "Massage a small amount onto wet skin.",
      "Rinse thoroughly with lukewarm water.",
      "Use morning and evening as comfortable for your skin.",
    ],
    customerReviews: [
      {
        id: "cleanser-review-1",
        reviewer: "Anika",
        rating: 5,
        title: "Feels gentle",
        comment:
          "Cleans away the day without leaving my skin feeling tight.",
      },
      {
        id: "cleanser-review-2",
        reviewer: "Rohan",
        rating: 5,
        title: "A simple daily cleanse",
        comment:
          "Rinses clean and doesn't take extra time out of my routine.",
      },
    ],
  },
  "sun-care-spf-50": {
    about:
      "An everyday SPF 50+ step made to sit at the end of your morning skincare routine and help keep sun protection simple.",
    benefits: [
      "SPF 50+ for your everyday sun-care routine",
      "Designed as the final step in morning skincare",
      "An easy companion to your daily essentials",
    ],
    howToUse: [
      "Apply generously as the final step in your morning routine.",
      "Reapply as directed on the product packaging.",
      "Use alongside protective clothing and shade.",
    ],
    customerReviews: [
      {
        id: "sun-care-review-1",
        reviewer: "Isha",
        rating: 5,
        title: "Easy daily protection",
        comment:
          "A lightweight-feeling step that sits comfortably under my makeup.",
      },
      {
        id: "sun-care-review-2",
        reviewer: "Neha",
        rating: 4,
        title: "A practical morning step",
        comment:
          "Easy to remember as the last step before heading out.",
      },
    ],
  },
};
