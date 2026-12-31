import { Suspense } from "react";
import ProductDetailsPage from "@/components/ProductDetailsPage/ProductDetailsPage";

interface PageProps {
  params: Promise<{ slug: string }>;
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
