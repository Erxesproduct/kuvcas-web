"use client";

import Link from "next/link";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 68 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 26,
        }}
      >
        <span className="eyebrow">SAVED ARCHIVE</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4vw, 46px)", margin: "4px 0 0" }}>
          WISHLIST ({products.length})
        </h1>
      </div>

      {products.length === 0 ? (
        <div style={{ background: "var(--card)", border: "1px solid var(--chrome-line)", padding: 48, textAlign: "center" }}>
          <p style={{ color: "var(--silver)", marginBottom: 18 }}>
            Хадгалсан загвар одоогоор алга байна.
          </p>
          <Link href="/products" className="btn btn-primary">
            EXPLORE THE DROP
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
