import { Suspense } from "react";
import { OrderDetailsPage } from "@/components/OrderPages/OrderPages";

interface PageProps {
  params: Promise<{ orderId: string }>;
}

async function OrderRoute({ params }: PageProps) {
  const { orderId } = await params;
  return <OrderDetailsPage orderId={orderId} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[50vh] max-w-[1000px] px-5 py-16 text-sm text-[#77716C]">
          Loading order…
        </main>
      }
    >
      <OrderRoute params={params} />
    </Suspense>
  );
}
