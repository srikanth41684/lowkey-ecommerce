import { Suspense } from "react";
import { TrackOrderPage } from "@/components/OrderPages/OrderPages";

interface PageProps {
  params: Promise<{ trackingCode: string }>;
}

async function TrackingRoute({ params }: PageProps) {
  const { trackingCode } = await params;
  return <TrackOrderPage initialCode={trackingCode} />;
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-[50vh] max-w-[1000px] px-5 py-16 text-sm text-[#77716C]">
          Loading tracking details…
        </main>
      }
    >
      <TrackingRoute params={params} />
    </Suspense>
  );
}
