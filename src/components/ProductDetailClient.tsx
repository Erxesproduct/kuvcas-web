"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Minus, Plus, Ruler, ShieldCheck, ShoppingBag, Truck, X, ZoomIn } from "lucide-react";
import type { Product, ProductVariant } from "@/lib/types";
import { catalog, formatMnt, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImage, setSelectedImage] = useState(
    product.images[0] || product.thumbnail || ""
  );
  const [zoomed, setZoomed] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants.find((v) => (v.stock ?? 0) > 0) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const pricing = getEffectivePricing(selectedVariant ?? product);
  const wishlisted = isWishlisted(product.id);

  return (
    <div style={{ display: "grid", gap: 44, minWidth: 0 }}>
      <div
        className="split-2"
        style={{
          gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
          alignItems: "start",
          gap: 36,
        }}
      >
        {/* LEFT: Large Dark Gallery with Zoom */}
        <div style={{ display: "grid", gap: 12, minWidth: 0 }}>
          <div
            onClick={() => setZoomed((z) => !z)}
            style={{
              position: "relative",
              aspectRatio: "3 / 4",
              background: "#101012",
              border: "1px solid var(--chrome-line-strong)",
              overflow: "hidden",
              cursor: zoomed ? "zoom-out" : "zoom-in",
            }}
          >
            {selectedImage && (
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 52vw"
                quality={82}
                style={{
                  objectFit: "cover",
                  transform: zoomed ? "scale(1.6)" : "scale(1)",
                  transition: "transform 0.35s ease",
                }}
              />
            )}
            <span
              style={{
                position: "absolute",
                bottom: 12,
                right: 12,
                background: "rgba(8, 8, 8, 0.82)",
                border: "1px solid var(--chrome-line-strong)",
                color: "var(--silver-bright)",
                padding: "5px 10px",
                fontSize: 11,
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <ZoomIn size={13} /> {zoomed ? "Жижигрүүлэх" : "Томруулах"}
            </span>
          </div>

          {product.images.length > 1 && (
            <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => {
                    setSelectedImage(img);
                    setZoomed(false);
                  }}
                  style={{
                    width: 76,
                    height: 98,
                    padding: 0,
                    background: "#121214",
                    border:
                      selectedImage === img
                        ? "1.5px solid var(--text)"
                        : "1px solid var(--chrome-line)",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    width={76}
                    height={98}
                    quality={65}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Luxury Dark Purchase Panel */}
        <div
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--chrome-line-strong)",
            padding: "clamp(18px, 3vw, 30px)",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            minWidth: 0,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span className="eyebrow">KUVCAS / {product.garmentType.toUpperCase()}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: product.inStock ? "#86EFAC" : "var(--text-muted)",
              }}
            >
              {product.inStock ? "● IN STOCK" : "ARCHIVE / SOLD OUT"}
            </span>
          </div>

          <h1
            className="font-display"
            style={{ fontSize: "clamp(26px, 3.2vw, 40px)", margin: 0, lineHeight: 1.08 }}
          >
            {product.name}
          </h1>

          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <strong style={{ fontSize: 26, fontWeight: 600, color: "var(--text)" }}>
              {formatMnt(pricing.currentPrice)}
            </strong>
            {pricing.originalPrice !== null && (
              <span style={{ fontSize: 16, color: "var(--text-muted)", textDecoration: "line-through" }}>
                {formatMnt(pricing.originalPrice)}
              </span>
            )}
          </div>

          {/* Real Variant / Size / Color Selector */}
          {product.variants.length > 0 && (
            <div style={{ display: "grid", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="eyebrow">SELECT SIZE / COLOR</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--silver)",
                    fontSize: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    textDecoration: "underline",
                  }}
                >
                  <Ruler size={13} /> Хэмжээний заавар
                </button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {product.variants.map((v) => {
                  const selected = selectedVariant?.id === v.id;
                  const label =
                    v.options.map((o) => o.value).join(" · ") || `Option #${v.id}`;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(v);
                        if (v.image) setSelectedImage(v.image);
                      }}
                      style={{
                        padding: "9px 14px",
                        border: selected
                          ? "1px solid var(--text)"
                          : "1px solid var(--chrome-line-strong)",
                        background: selected ? "var(--text)" : "var(--card)",
                        color: selected ? "#080808" : "var(--text)",
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Add to Bag + Wishlist */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
            <div
              style={{
                display: "inline-flex",
                border: "1px solid var(--chrome-line-strong)",
                background: "var(--card)",
              }}
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{ width: 42, height: 48, border: "none", background: "none", color: "var(--text)" }}
                aria-label="Хасах"
              >
                <Minus size={14} />
              </button>
              <span style={{ minWidth: 36, display: "grid", placeItems: "center", fontWeight: 600 }}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                style={{ width: 42, height: 48, border: "none", background: "none", color: "var(--text)" }}
                aria-label="Нэмэх"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: "1 1 160px", minWidth: 0, minHeight: 48 }}
              onClick={() => addToCart(product, quantity, selectedVariant)}
            >
              <ShoppingBag size={16} /> ADD TO BAG
            </button>

            <button
              type="button"
              className="btn btn-silver-outline"
              style={{ padding: "0 14px", minHeight: 48 }}
              onClick={() => toggleWishlist(product.id)}
              aria-label="Хадгалах"
            >
              <Heart size={17} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Delivery & 72h Exchange Details */}
          <div
            style={{
              padding: 16,
              background: "var(--card)",
              border: "1px solid var(--chrome-line)",
              display: "grid",
              gap: 10,
              fontSize: 12.5,
              color: "var(--silver)",
            }}
          >
            <div style={{ display: "flex", gap: 9 }}>
              <Truck size={15} color="var(--silver-bright)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong style={{ color: "var(--text)" }}>Хүргэлт (9,000₮):</strong>{" "}
                {catalog.shop.deliveryRule}
              </span>
            </div>
            <div style={{ display: "flex", gap: 9 }}>
              <ShieldCheck size={15} color="#D4424F" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong style={{ color: "var(--text)" }}>72 цагийн солилцоо:</strong>{" "}
                Хэмжээ томдох эсвэл жижигдэх тохиолдолд 72 цагийн дотор өөр загвар/хэмжээгээр
                солиулна. Peace Mall 6F &amp; Tara Center 2F салбараас үнэгүй авч болно.
              </span>
            </div>
          </div>

          {/* Product Details / Fit / Care */}
          <div style={{ display: "grid", gap: 14, paddingTop: 10, borderTop: "1px solid var(--chrome-line)" }}>
            {product.description && (
              <div>
                <div className="eyebrow" style={{ marginBottom: 6 }}>PRODUCT DETAILS</div>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--silver)", whiteSpace: "pre-line", lineHeight: 1.7 }}>
                  {product.description}
                </p>
              </div>
            )}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                gap: 12,
                fontSize: 12.5,
                color: "var(--silver)",
              }}
            >
              <div style={{ padding: 12, background: "var(--card)", border: "1px solid var(--chrome-line)" }}>
                <div style={{ color: "var(--text)", fontWeight: 600, marginBottom: 4 }}>FIT &amp; SILHOUETTE</div>
                <div>Unisex streetwear cut · KUVCAS everyday comfort.</div>
              </div>
              <div style={{ padding: 12, background: "var(--card)", border: "1px solid var(--chrome-line)" }}>
                <div style={{ color: "var(--text)", fontWeight: 600, marginBottom: 4 }}>CARE</div>
                <div>30°C хүйтэн усанд дотор талыг нь эргүүлж угаана. Цайруулагч хэрэглэхгүй.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DARK EDITORIAL CAMPAIGN INTERLUDE */}
      <section
        style={{
          position: "relative",
          minHeight: 240,
          border: "1px solid var(--chrome-line-strong)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "32px clamp(20px, 4vw, 48px)",
        }}
      >
        <Image
          src="/images/hero-campaign.webp"
          alt="KUVCAS dark streetwear campaign"
          fill
          sizes="100vw"
          quality={72}
          style={{
            objectFit: "cover",
            opacity: 0.42,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.5) 100%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 520 }}>
          <span className="eyebrow">FOR DAILY WEAR. BUILT WITH CARE.</span>
          <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(26px, 3.4vw, 40px)", margin: "6px 0 8px" }}>
            DARKNESS. PRECISION. POWER.
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--silver)" }}>
            Peace Mall 6 давхар 607 болон Tara Center 2 давхар B-235 салбаруудад өдөр бүр
            12:00–20:00 цагийн хооронд өмсөж үзээд авах боломжтой.
          </p>
        </div>
      </section>

      {/* SIZE GUIDE MODAL */}
      {sizeGuideOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setSizeGuideOpen(false)} />
          <div
            role="dialog"
            aria-label="KUVCAS Size Guide"
            style={{
              position: "fixed",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: "min(520px, 92vw)",
              background: "#0E0E10",
              border: "1px solid var(--chrome-line-strong)",
              padding: 24,
              zIndex: 95,
              display: "grid",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span className="eyebrow">KUVCAS FIT REFERENCE</span>
                <h3 style={{ margin: "4px 0 0", fontSize: 20 }}>Хэмжээний лавлагаа</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSizeGuideOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--chrome-line-strong)", textAlign: "left" }}>
                  <th style={{ padding: "8px 6px" }}>Size</th>
                  <th style={{ padding: "8px 6px" }}>Өндрийн баримжаа</th>
                  <th style={{ padding: "8px 6px" }}>Суулт</th>
                </tr>
              </thead>
              <tbody style={{ color: "var(--silver)" }}>
                {[
                  ["M", "155 – 165 CM", "Relaxed Street"],
                  ["L", "165 – 170 CM", "Oversized Street"],
                  ["XL", "170 – 180 CM", "Oversized Street"],
                  ["XXL", "180 – 190 CM", "Boxy / Tall Fit"],
                ].map(([sz, h, fit]) => (
                  <tr key={sz} style={{ borderBottom: "1px solid var(--chrome-line)" }}>
                    <td style={{ padding: "9px 6px", color: "var(--text)", fontWeight: 600 }}>{sz}</td>
                    <td style={{ padding: "9px 6px" }}>{h}</td>
                    <td style={{ padding: "9px 6px" }}>{fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)" }}>
              Хэмжээ томдох эсвэл жижигдвэл 72 цагийн дотор өөр хэмжээ/загвараар солиулах
              боломжтой (Утас: {catalog.shop.phone}).
            </p>
          </div>
        </>
      )}

      {/* STICKY MOBILE ADD TO BAG BAR */}
      <div className="mobile-sticky-pdp">
        <div>
          <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.1em" }}>PRICE</div>
          <strong style={{ fontSize: 16 }}>{formatMnt(pricing.currentPrice)}</strong>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          style={{ flex: 1, minHeight: 42 }}
          onClick={() => addToCart(product, quantity, selectedVariant)}
        >
          <ShoppingBag size={15} /> ADD TO BAG
        </button>
      </div>
    </div>
  );
}
