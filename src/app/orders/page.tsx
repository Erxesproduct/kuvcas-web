"use client";

import Link from "next/link";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";
import { ORDER_STATUSES } from "@/lib/order-config";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 68 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">ACCOUNT &amp; ORDERS</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4vw, 46px)", margin: "4px 0 0" }}>
          MY ORDERS
        </h1>
      </div>

      {orders.length === 0 ? (
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--chrome-line)",
            padding: 40,
            textAlign: "center",
            marginBottom: 44,
          }}
        >
          <p style={{ color: "var(--silver)", marginBottom: 18 }}>
            Бүртгэгдсэн захиалга одоогоор алга байна.
          </p>
          <Link href="/products" className="btn btn-primary">
            SHOP THE DROP
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 16, marginBottom: 48 }}>
          {orders.map((ord) => {
            const st = ORDER_STATUSES[ord.status];
            return (
              <div
                key={ord.orderNumber}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--chrome-line-strong)",
                  padding: 20,
                  display: "grid",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10 }}>
                  <div>
                    <strong style={{ fontSize: 17 }}>#{ord.orderNumber}</strong>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                      {new Date(ord.createdAt).toLocaleString("mn-MN")} · {ord.deliveryLabel}
                    </div>
                  </div>
                  <span style={{ border: "1px solid var(--crimson-bright)", background: "var(--burgundy)", padding: "4px 10px", fontSize: 11.5, fontWeight: 600 }}>
                    {st.label}
                  </span>
                </div>
                <div style={{ display: "grid", gap: 4, fontSize: 13, color: "var(--silver)" }}>
                  {ord.items.map((it) => (
                    <div key={`${it.productId}-${it.variantId || "base"}`} style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>{it.name} × {it.quantity}</span>
                      <strong style={{ color: "var(--text)" }}>{formatMnt(it.unitPrice * it.quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: "1px solid var(--chrome-line)", paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                  <span>Нийт</span>
                  <span>{formatMnt(ord.total)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <span className="eyebrow">ORDER STATUS LIFECYCLE</span>
      <div
        style={{
          marginTop: 14,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: 12,
        }}
      >
        {Object.values(ORDER_STATUSES).map((s, idx) => (
          <div
            key={s.code}
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--chrome-line)",
              padding: 16,
              display: "grid",
              gap: 6,
            }}
          >
            <div style={{ fontSize: 11, color: "#D4424F", fontWeight: 600 }}>0{idx + 1} · {s.label}</div>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--silver)" }}>{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
