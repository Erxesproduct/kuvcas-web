import { redirect, notFound } from "next/navigation";
import { getProductById } from "@/lib/catalog";

/**
 * Preserves legacy kuvcas.com Zochil URLs (/products/{categoryId}/{productId}).
 */
export default async function LegacyProductRedirectPage({
  params,
}: {
  params: Promise<{ id: string; productId: string }>;
}) {
  const { productId } = await params;
  const product = getProductById(Number(productId));
  if (!product) notFound();
  redirect(`/products/${product.id}`);
}
