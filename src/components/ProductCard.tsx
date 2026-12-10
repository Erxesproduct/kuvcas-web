"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [hovered, setHovered] = useState(false);
  const pricing = getEffectivePricing(product);
  const wishlisted = isWishlisted(product.id);
  const defaultVariant =
    product.variants.find((v) => (v.stock ?? 0) > 0) || product.variants[0];

  const compactSizes = product.sizes.map((s) => s.split(" ")[0]).slice(0, 4);

  return (
    <article
      className="product-card"
      onMouseEnter={() => {
        if (!hovered && product.hoverImage) setHovered(true);
      }}
    >
      <div className="product-card-media">
        <Link
          href={`/products/${product.id}`}
          style={{ display: "block", position: "relative", width: "100%", height: "100%" }}
        >
          {product.thumbnail && (
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              sizes="(max-width: 680px) 50vw, (max-width: 1120px) 33vw, 25vw"
              quality={75}
              priority={priority}
              className="img-primary"
              style={{ objectFit: "cover" }}
            />
          )}
          {hovered && product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt={`${product.name} нэмэлт зураг`}
              fill
              sizes="(max-width: 680px) 50vw, (max-width: 1120px) 33vw, 25vw"
              quality={72}
              className="img-hover"
              style={{ objectFit: "cover" }}
            />
          )}
        </Link>

        {/* Top-left subtle silver / crimson status label */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            zIndex: 2,
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            pointerEvents: "none",
          }}
        >
          {pricing.isOnSale && (
            <span
              style={{
                background: "var(--crimson)",
                color: "#FFFFFF",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.08em",
                padding: "3px 7px",
              }}
            >
              -{pricing.discountPercent}%
            </span>
          )}
          {!product.inStock && (
            <span
              style={{
                background: "rgba(8, 8, 8, 0.84)",
                border: "1px solid var(--chrome-line-strong)",
                color: "var(--silver)",
                fontSize: 9.5,
                fontWeight: 600,
                letterSpacing: "0.1em",
                padding: "3px 7px",
              }}
            >
              SOLD OUT
            </span>
          )}
        </div>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Хадгалах"
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            width: 32,
            height: 32,
            background: wishlisted ? "var(--crimson)" : "rgba(8, 8, 8, 0.72)",
            border: "1px solid var(--chrome-line-strong)",
            color: "#FFFFFF",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-card-body">
        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.03em",
            textTransform: "uppercase",
            lineHeight: 1.38,
            color: "var(--text)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: 36,
          }}
        >
          {product.name}
        </Link>

        {/* Available sizes */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 5,
            minHeight: 18,
          }}
        >
          {compactSizes.length > 0 ? (
            compactSizes.map((sz) => (
              <span
                key={sz}
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  color: "var(--silver)",
                  border: "1px solid var(--chrome-line)",
                  padding: "1px 5px",
                  letterSpacing: "0.05em",
                }}
              >
                {sz}
              </span>
            ))
          ) : (
            <span style={{ fontSize: 10.5, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {product.garmentType}
            </span>
          )}
        </div>

        <div className="product-card-footer">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text)", lineHeight: 1.15 }}>
              {formatMnt(pricing.currentPrice)}
            </div>
            {pricing.originalPrice !== null && (
              <div
                style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  textDecoration: "line-through",
                  marginTop: 2,
                }}
              >
                {formatMnt(pricing.originalPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={pricing.currentPrice === null}
            onClick={() => addToCart(product, 1, defaultVariant)}
            className="product-card-add"
          >
            <ShoppingBag size={12} /> ADD
          </button>
        </div>
      </div>
    </article>
  );
}
