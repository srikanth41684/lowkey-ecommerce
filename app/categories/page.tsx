import { createPageMetadata } from "@/lib/metadata";
import CategoriesPage from "@/components/CategoriesPage/CategoriesPage";

export const metadata = createPageMetadata(
  "Skincare Categories",
  "Explore LOWKEY serums, cleansers, sun care, moisturisers, and body care for a thoughtful everyday skincare routine.",
);

export default function Page() {
  return <CategoriesPage />;
}
