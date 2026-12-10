import type { Metadata } from "next";
import { catalog } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUSES, PAYMENT_METHODS } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Delivery, Payments & 72h Exchange | KUVCAS",
  description:
    "KUVCAS Ulaanbaatar 24-48h delivery (9,000₮), free store pickup at Peace Mall & Tara Center, QPay/Pocket Zero/Sono/Bank card, and 72-hour size exchange.",
};

export default function DeliveryPage() {
  return (
    <div className="container" style={{ paddingTop: 38, paddingBottom: 72 }}>
      <div
        style={{
          paddingBottom: 20,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 32,
        }}
      >
        <span className="eyebrow">DELIVERY · PAYMENTS · EXCHANGE</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4.4vw, 52px)", margin: "6px 0 0" }}>
          CLIENT CARE &amp; SHIPPING
        </h1>
      </div>

      <section style={{ marginBottom: 40 }}>
        <h2 className="font-display" style={{ fontSize: 26, marginBottom: 12 }}>
          1. ХҮРГЭЛТИЙН БҮС БА ТӨЛБӨР
        </h2>
        <p style={{ color: "var(--silver)", fontSize: 14, marginBottom: 18 }}>
          {catalog.shop.deliveryRule}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14 }}>
          {DELIVERY_ZONES.map((z) => (
            <div key={z.id} style={{ background: "var(--card)", border: "1px solid var(--chrome-line)", padding: 20, display: "grid", gap: 8 }}>
              <strong style={{ fontSize: 15 }}>{z.title}</strong>
              <div style={{ fontSize: 12.5, color: "#D4424F", fontWeight: 600 }}>
                {z.feeMnt === 0 ? "ҮНЭГҮЙ" : `${z.feeMnt?.toLocaleString("en-US")}₮`} · {z.window}
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.6 }}>
                {z.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 40, background: "var(--bg-elevated)", border: "1px solid var(--chrome-line)", padding: 24 }}>
        <h2 className="font-display" style={{ fontSize: 24, marginBottom: 10 }}>
          2. ТӨЛБӨРИЙН ХЭРЭГСЭЛ
        </h2>
        <p style={{ color: "var(--silver)", fontSize: 14, marginBottom: 14 }}>
          {catalog.shop.paymentRule}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {PAYMENT_METHODS.map((pm) => (
            <span key={pm.id} style={{ padding: "7px 14px", background: "var(--card)", border: "1px solid var(--chrome-line-strong)", fontSize: 12.5, fontWeight: 600 }}>
              {pm.label}
            </span>
          ))}
        </div>
      </section>

      <section id="exchange" style={{ marginBottom: 40, background: "var(--bg-elevated)", border: "1px solid var(--chrome-line)", padding: 24 }}>
        <h2 className="font-display" style={{ fontSize: 24, marginBottom: 10 }}>
          3. БУЦААЛТ БА 72 ЦАГИЙН СОЛИЛЦОО
        </h2>
        <p style={{ margin: 0, color: "var(--silver)", fontSize: 14, lineHeight: 1.75 }}>
          {catalog.shop.termsOfService}
        </p>
      </section>

      <section>
        <h2 className="font-display" style={{ fontSize: 24, marginBottom: 14 }}>
          4. ЗАХИАЛГЫН ТӨЛӨВИЙН ДАРААЛАЛ
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
          {Object.values(ORDER_STATUSES).map((s, idx) => (
            <div key={s.code} style={{ background: "var(--card)", border: "1px solid var(--chrome-line)", padding: 16 }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: "#D4424F", marginBottom: 5 }}>
                0{idx + 1} · {s.label}
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--silver)" }}>{s.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
