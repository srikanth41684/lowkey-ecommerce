import { createPageMetadata } from "@/lib/metadata";
import CheckoutPage from "@/components/CheckoutPage/CheckoutPage";

export const metadata = createPageMetadata(
  "Checkout",
  "Enter delivery details to place a LOWKEY demo order. No payment is collected.",
  { noIndex: true },
);

export default function Page() {
  return <CheckoutPage />;
}
