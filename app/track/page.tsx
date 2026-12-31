import { createPageMetadata } from "@/lib/metadata";
import { TrackOrderPage } from "@/components/OrderPages/OrderPages";

export const metadata = createPageMetadata(
  "Track an Order",
  "Look up the latest delivery progress for a LOWKEY order.",
  { noIndex: true },
);

export default function Page() {
  return <TrackOrderPage />;
}
