import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProducts,
  getEffectivePricing,
  getProductById,
  getRelatedProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export async function generateStaticParams() {
  return getAllProducts().slice(0, 80).map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Not Found | KUVCAS" };
  return {
    title: `${product.name} | KUVCAS`,
    description:
      product.description?.slice(0, 155) ||
      `${product.name} — KUVCAS underground luxury streetwear. FOR DAILY WEAR. BUILT WITH CARE.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const pricing = getEffectivePricing(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    brand: { "@type": "Brand", name: "KUVCAS" },
    offers:
      pricing.currentPrice !== null
        ? {
            "@type": "Offer",
            priceCurrency: "MNT",
            price: pricing.currentPrice,
            availability: product.inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          }
        : undefined,
  };

  return (
    <div className="container" style={{ paddingTop: 28, paddingBottom: 84 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav
        aria-label="Breadcrumb"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          fontSize: 11.5,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          marginBottom: 22,
        }}
      >
        <Link href="/">HOME</Link>
        <span>/</span>
        <Link href={`/products?type=${product.garmentType}`}>
          {product.garmentType}
        </Link>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {related.length > 0 && (
        <section style={{ marginTop: 68 }}>
          <div
            style={{
              paddingBottom: 16,
              borderBottom: "1px solid var(--chrome-line-strong)",
              marginBottom: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
            }}
          >
            <div>
              <span className="eyebrow">COMPLETE THE LOOK</span>
              <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(24px, 3vw, 36px)", margin: "4px 0 0" }}>
                RELATED PIECES
              </h2>
            </div>
            <Link
              href={`/products?type=${product.garmentType}`}
              style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", color: "var(--silver)" }}
            >
              VIEW ALL →
            </Link>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
