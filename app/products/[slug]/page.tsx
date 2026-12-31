import type { Metadata } from "next";
import { Suspense } from "react";
import ProductDetailsPage from "@/components/ProductDetailsPage/ProductDetailsPage";
import { bestSellers } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = bestSellers.find((item) => item.slug === slug);

  return product
    ? createPageMetadata(
        product.name,
        `${product.description} Explore product details, directions, ratings, and reviews from LOWKEY.`,
      )
    : createPageMetadata(
        "Product Not Found",
        "This LOWKEY product could not be found. Browse the skincare categories to explore available products.",
      );
}

async function ProductRoute({ params }: PageProps) {
  const { slug } = await params;
  return <ProductDetailsPage slug={slug} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[50vh] max-w-[1260px] px-5 py-16 text-sm text-[#77716C]">
          Loading product…
        </main>
      }
    >
      <ProductRoute params={params} />
    </Suspense>
  );
}
