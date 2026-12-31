import { createPageMetadata } from "@/lib/metadata";
import { OrdersPage } from "@/components/OrderPages/OrderPages";

export const metadata = createPageMetadata(
  "My Orders",
  "Review your LOWKEY order history and delivery updates.",
  { noIndex: true },
);

export default function Page() {
  return <OrdersPage />;
}
