"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, subtotal, defaultDeliveryFee, updateQuantity, removeFromCart, clearCart } =
    useStore();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "72px 24px", textAlign: "center" }}>
        <span className="eyebrow">SHOPPING BAG</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: 40, margin: "8px 0 12px" }}>
          YOUR BAG IS EMPTY
        </h1>
        <Link href="/products" className="btn btn-primary">
          EXPLORE THE DROP
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          paddingBottom: 18,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 26,
        }}
      >
        <div>
          <span className="eyebrow">SHOPPING BAG</span>
          <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4vw, 46px)", margin: "4px 0 0" }}>
            YOUR BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 12.5 }}
        >
          Сагс цэвэрлэх
        </button>
      </div>

      <div
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 0.75fr)", alignItems: "start" }}
      >
        <div style={{ display: "grid", gap: 14 }}>
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.variantId || "base"}`}
              className="cart-item-row"
            >
              <div
                className="cart-item-thumb"
                style={{ position: "relative", width: 88, height: 112, background: "#121214", overflow: "hidden", border: "1px solid var(--chrome-line)" }}
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="88px"
                    quality={72}
                    style={{ objectFit: "cover" }}
                  />
                )}
              </div>

              <div style={{ minWidth: 0 }}>
                <Link
                  href={`/products/${item.productId}`}
                  style={{ fontSize: 14.5, fontWeight: 600, textTransform: "uppercase", display: "block" }}
                >
                  {item.name}
                </Link>
                {item.variantLabel && (
                  <div style={{ fontSize: 12.5, color: "var(--silver)", marginTop: 4 }}>
                    {item.variantLabel}
                  </div>
                )}
                <div style={{ fontSize: 12.5, color: "var(--text-muted)", marginTop: 6 }}>
                  {formatMnt(item.unitPrice)}
                </div>
              </div>

              <div className="cart-item-price" style={{ display: "grid", gap: 10, justifyItems: "end" }}>
                <strong style={{ fontSize: 16 }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "inline-flex", border: "1px solid var(--chrome-line-strong)" }}>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.variantId)
                      }
                      style={{ width: 30, height: 30, border: "none", background: "none", color: "var(--text)" }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 26, display: "grid", placeItems: "center", fontSize: 13 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.variantId)
                      }
                      style={{ width: 30, height: 30, border: "none", background: "none", color: "var(--text)" }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variantId)}
                    style={{ border: "none", background: "none", color: "var(--text-muted)", padding: 4 }}
                    aria-label="Устгах"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--chrome-line-strong)",
            padding: 24,
            display: "grid",
            gap: 14,
          }}
        >
          <span className="eyebrow">ORDER SUMMARY</span>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--silver)" }}>
            <span>Барааны дүн</span>
            <strong style={{ color: "var(--text)" }}>{formatMnt(subtotal)}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "var(--text-muted)" }}>
            <span>УБ хүргэлт</span>
            <span>{formatMnt(defaultDeliveryFee)} (Салбараас үнэгүй)</span>
          </div>
          <p style={{ margin: 0, fontSize: 12, color: "var(--text-muted)", lineHeight: 1.6 }}>
            {catalog.shop.deliveryRule}
          </p>
          <Link href="/checkout" className="btn btn-primary" style={{ minHeight: 48 }}>
            PROCEED TO CHECKOUT →
          </Link>
          <Link href="/products" className="btn btn-silver-outline">
            CONTINUE SHOPPING
          </Link>
        </aside>
      </div>
    </div>
  );
}
