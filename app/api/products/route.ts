import { bestSellers } from "@/lib/catalog";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search")?.trim().toLowerCase();
  const category = request.nextUrl.searchParams
    .get("category")
    ?.trim()
    .toLowerCase();
  const products = bestSellers.filter((product) => {
    if (product.status !== "active") return false;
    if (category && product.category.toLowerCase() !== category) return false;
    if (
      search &&
      !`${product.name} ${product.description} ${product.category} ${product.slug}`
        .toLowerCase()
        .includes(search)
    ) {
      return false;
    }
    return true;
  });

  return Response.json({ products });
}
