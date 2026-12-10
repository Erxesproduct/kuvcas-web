"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    subtotal,
    defaultDeliveryFee,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setCartOpen(false)} />
      <aside className="drawer-panel" aria-label="Shopping Bag">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 20px",
            borderBottom: "1px solid var(--chrome-line-strong)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <ShoppingBag size={17} color="var(--silver-bright)" />
            <strong style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: "0.14em" }}>
              BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
            </strong>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setCartOpen(false)}
            aria-label="Хаах"
          >
            <X size={19} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 16px" }}>
              <p style={{ color: "var(--text-muted)", marginBottom: 18, fontSize: 14 }}>
                Таны сагс хоосон байна.
              </p>
              <Link
                href="/products"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                SHOP THE DROP
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 16 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px minmax(0, 1fr)",
                    gap: 14,
                    paddingBottom: 16,
                    borderBottom: "1px solid var(--chrome-line)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 74,
                      height: 94,
                      background: "#121214",
                      border: "1px solid var(--chrome-line)",
                      overflow: "hidden",
                    }}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="74px"
                        quality={70}
                        style={{ objectFit: "cover" }}
                      />
                    )}
                  </div>

                  <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 5 }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={() => setCartOpen(false)}
                      style={{ fontSize: 13, fontWeight: 600, textTransform: "uppercase", lineHeight: 1.35 }}
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel && (
                      <div style={{ fontSize: 11.5, color: "var(--silver)" }}>
                        {item.variantLabel}
                      </div>
                    )}

                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: "1px solid var(--chrome-line-strong)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none", color: "var(--text)" }}
                          aria-label="Хасах"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ minWidth: 24, textAlign: "center", fontSize: 12.5 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none", color: "var(--text)" }}
                          aria-label="Нэмэх"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <strong style={{ fontSize: 13.5 }}>
                          {formatMnt(item.unitPrice * item.quantity)}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          style={{ border: "none", background: "none", color: "var(--text-muted)", padding: 4 }}
                          aria-label="Устгах"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: 20,
              borderTop: "1px solid var(--chrome-line-strong)",
              background: "#080808",
              display: "grid",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--silver)" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--text-muted)" }}>
              <span>УБ Хүргэлт (24–48 цаг)</span>
              <span>{formatMnt(defaultDeliveryFee)} (Салбараас үнэгүй)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700, paddingTop: 6, borderTop: "1px solid var(--chrome-line)" }}>
              <span>Нийт</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
              <Link
                href="/cart"
                className="btn btn-silver-outline"
                onClick={() => setCartOpen(false)}
              >
                Сагс
              </Link>
              <Link
                href="/checkout"
                className="btn btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Захиалах
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
