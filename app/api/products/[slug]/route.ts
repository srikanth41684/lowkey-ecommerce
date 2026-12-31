import {
  bestSellers,
  productDetailsBySlug,
  type ProductDetails,
} from "@/lib/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const product = bestSellers.find(
    (item) => item.slug === slug && item.status === "active",
  );

  if (!product) {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }

  const detailContent = productDetailsBySlug[product.slug];
  if (!detailContent) {
    throw new Error(`Product details are missing for "${product.slug}".`);
  }

  const similarProducts = bestSellers
    .filter((item) => item.status === "active" && item.id !== product.id)
    .sort(
      (first, second) =>
        Number(second.category === product.category) -
        Number(first.category === product.category),
    )
    .slice(0, 3);

  return Response.json({
    product: { ...product, ...detailContent } satisfies ProductDetails,
    similarProducts,
  });
}
