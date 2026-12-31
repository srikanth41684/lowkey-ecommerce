import { categories } from "@/lib/catalog";

export async function GET() {
  return Response.json({
    categories: categories.filter((category) => category.status === "active"),
  });
}
