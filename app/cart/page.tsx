import { createPageMetadata } from "@/lib/metadata";
import CartPage from "@/components/CartPage/CartPage";

export const metadata = createPageMetadata(
  "Shopping Bag",
  "Review your LOWKEY bag, update quantities, and continue to checkout.",
  { noIndex: true },
);

export default function Page() {
  return <CartPage />;
}
