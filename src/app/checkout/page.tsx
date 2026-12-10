"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Info, Phone, Printer } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { catalog, formatMnt } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  getDeliveryZone,
} from "@/lib/order-config";
import type { DeliveryZoneId, PaymentMethodId, SavedOrder } from "@/lib/types";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart, saveOrder } = useStore();
  const [customerType, setCustomerType] = useState<"individual" | "company">("individual");
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneId>("ub_standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("qpay");
  const [note, setNote] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [receipt, setReceipt] = useState<SavedOrder | null>(null);

  const activeZone = getDeliveryZone(deliveryZone);
  const deliveryFee = activeZone.feeMnt ?? 0;
  const total = subtotal + deliveryFee;

  if (receipt) {
    const statusMeta = ORDER_STATUSES[receipt.status];
    return (
      <div className="container" style={{ paddingTop: 40, paddingBottom: 72, maxWidth: 820 }}>
        <div
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--chrome-line-strong)",
            padding: "clamp(20px, 3.5vw, 34px)",
            display: "grid",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
            <div>
              <span className="eyebrow eyebrow-crimson">ORDER RECEIPT</span>
              <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(28px, 4vw, 40px)", margin: "6px 0 0" }}>
                ORDER #{receipt.orderNumber}
              </h1>
            </div>
            <span
              style={{
                border: "1px solid var(--crimson-bright)",
                background: "var(--burgundy)",
                color: "var(--text)",
                padding: "6px 12px",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.08em",
              }}
            >
              {statusMeta.label}
            </span>
          </div>

          <div
            style={{
              padding: 14,
              background: "var(--card)",
              border: "1px solid var(--chrome-line)",
              fontSize: 13,
              color: "var(--silver)",
              display: "flex",
              gap: 10,
            }}
          >
            <Info size={17} color="#D4424F" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ color: "var(--text)" }}>Төлбөр ба баталгаажуулалт:</strong> QPay,
              Pocket Zero, Sono болон eBarimt PosAPI автомат холболт erxes 3.0 админ тохиргоо
              хийгдсэний дараа шууд ажиллана. Одоогоор захиалгын дугаараар (
              <strong style={{ color: "var(--text)" }}>{receipt.orderNumber}</strong>) шилжүүлэх
              эсвэл <strong style={{ color: "var(--text)" }}>{catalog.shop.phone}</strong> утсаар
              баталгаажуулна уу.
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 16,
              padding: 16,
              background: "var(--card)",
              border: "1px solid var(--chrome-line)",
              fontSize: 13,
              color: "var(--silver)",
            }}
          >
            <div style={{ display: "grid", gap: 5 }}>
              <span className="eyebrow">CUSTOMER &amp; EBARIMT</span>
              <div><strong style={{ color: "var(--text)" }}>Нэр:</strong> {receipt.customerName}</div>
              {receipt.regNo && <div><strong style={{ color: "var(--text)" }}>РД:</strong> {receipt.regNo}</div>}
              <div><strong style={{ color: "var(--text)" }}>Утас:</strong> {receipt.phone}</div>
            </div>
            <div style={{ display: "grid", gap: 5 }}>
              <span className="eyebrow">DELIVERY &amp; PAYMENT</span>
              <div><strong style={{ color: "var(--text)" }}>Хүргэлт:</strong> {receipt.deliveryLabel}</div>
              <div><strong style={{ color: "var(--text)" }}>Хаяг:</strong> {receipt.address}</div>
              <div><strong style={{ color: "var(--text)" }}>Төлбөр:</strong> {receipt.paymentMethod.toUpperCase()}</div>
              {catalog.shop.bankAccount && (
                <div>
                  <strong style={{ color: "var(--text)" }}>Данс:</strong>{" "}
                  {catalog.shop.bankAccount.accountNumber} ({catalog.shop.bankAccount.accountName})
                </div>
              )}
            </div>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--chrome-line-strong)", textAlign: "left", color: "var(--silver)" }}>
                <th style={{ padding: "8px 0" }}>Загвар</th>
                <th style={{ padding: "8px 0", textAlign: "center" }}>Тоо</th>
                <th style={{ padding: "8px 0", textAlign: "right" }}>Дүн</th>
              </tr>
            </thead>
            <tbody>
              {receipt.items.map((item) => (
                <tr key={`${item.productId}-${item.variantId || "base"}`} style={{ borderBottom: "1px solid var(--chrome-line)" }}>
                  <td style={{ padding: "10px 0" }}>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    {item.variantLabel && <div style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{item.variantLabel}</div>}
                  </td>
                  <td style={{ padding: "10px 0", textAlign: "center" }}>{item.quantity}</td>
                  <td style={{ padding: "10px 0", textAlign: "right", fontWeight: 600 }}>
                    {formatMnt(item.unitPrice * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: "grid", gap: 6, justifyItems: "end", fontSize: 14, color: "var(--silver)" }}>
            <div>Барааны дүн: <strong style={{ color: "var(--text)" }}>{formatMnt(receipt.subtotal)}</strong></div>
            <div>Хүргэлт: <strong style={{ color: "var(--text)" }}>{formatMnt(receipt.deliveryFee)}</strong></div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", paddingTop: 6, borderTop: "1px solid var(--chrome-line-strong)" }}>
              Нийт: {formatMnt(receipt.total)}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <button type="button" onClick={() => window.print()} className="btn btn-primary">
              <Printer size={15} /> Баримт хэвлэх
            </button>
            <a href={`tel:${catalog.shop.phone}`} className="btn btn-silver-outline">
              <Phone size={15} /> {catalog.shop.phone}
            </a>
            <Link href="/orders" className="btn btn-silver-outline">
              Миний захиалга
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "72px 24px", textAlign: "center" }}>
        <h1 className="font-display silver-sheen" style={{ fontSize: 36, marginBottom: 16 }}>
          YOUR BAG IS EMPTY
        </h1>
        <Link href="/products" className="btn btn-primary">
          SHOP THE DROP
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNumber = `KVC-${Date.now().toString().slice(-6)}`;
    const newOrder: SavedOrder = {
      orderNumber,
      createdAt: new Date().toISOString(),
      status: "pending_payment",
      customerType,
      customerName: name.trim(),
      regNo: regNo.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address:
        deliveryZone === "pickup_peace_mall"
          ? "PEACE MALL 6F, 607"
          : deliveryZone === "pickup_tara_center"
            ? "TARA CENTER 2F, B-235"
            : address.trim(),
      deliveryZone,
      paymentMethod,
      note: note.trim(),
      items: cart,
      subtotal,
      deliveryFee,
      deliveryLabel: activeZone.title,
      total,
    };
    saveOrder(newOrder);
    clearCart();
    setReceipt(newOrder);
  };

  return (
    <div className="container" style={{ paddingTop: 36, paddingBottom: 64 }}>
      <div
        style={{
          paddingBottom: 18,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 28,
        }}
      >
        <span className="eyebrow">KUVCAS CHECKOUT</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4vw, 48px)", margin: "4px 0 0" }}>
          COMPLETE ORDER
        </h1>
      </div>

      <div
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.75fr)", alignItems: "start" }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--chrome-line-strong)",
            padding: "clamp(18px, 3vw, 28px)",
            display: "grid",
            gap: 20,
          }}
        >
          {/* 1. eBarimt Customer Type */}
          <div>
            <span className="eyebrow" style={{ marginBottom: 10 }}>1. ХЭРЭГЛЭГЧ / EBARIMT</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { id: "individual" as const, label: "Хувь хүн" },
                { id: "company" as const, label: "Байгууллага (НӨАТ)" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCustomerType(t.id)}
                  style={{
                    padding: "11px 12px",
                    border:
                      customerType === t.id
                        ? "1px solid var(--text)"
                        : "1px solid var(--chrome-line)",
                    background: customerType === t.id ? "var(--card-hover)" : "var(--card)",
                    color: "var(--text)",
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
                {customerType === "company" ? "Байгууллагын нэр *" : "Хүлээн авагчийн нэр *"}
              </label>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="dark-input" />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
                Утасны дугаар *
              </label>
              <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="dark-input" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
                {customerType === "company" ? "Байгууллагын РД *" : "Регистрийн дугаар (eBarimt)"}
              </label>
              <input
                required={customerType === "company"}
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                className="dark-input"
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
                Имэйл
              </label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="dark-input" />
            </div>
          </div>

          {/* 2. Delivery Zones */}
          <div>
            <span className="eyebrow" style={{ marginBottom: 10 }}>2. ХҮРГЭЛТ БА САЛБАРААС АВАХ</span>
            <div style={{ display: "grid", gap: 10 }}>
              {DELIVERY_ZONES.map((z) => {
                const selected = deliveryZone === z.id;
                return (
                  <label
                    key={z.id}
                    style={{
                      display: "grid",
                      gap: 4,
                      padding: 14,
                      border: selected
                        ? "1px solid var(--text)"
                        : "1px solid var(--chrome-line)",
                      background: selected ? "var(--card-hover)" : "var(--card)",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 13.5 }}>
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={selected}
                          onChange={() => setDeliveryZone(z.id)}
                        />
                        {z.title}
                      </span>
                      <strong style={{ fontSize: 12.5, color: z.feeMnt === 0 ? "#86EFAC" : "var(--silver-bright)" }}>
                        {z.feeMnt === 0 ? "ҮНЭГҮЙ" : formatMnt(z.feeMnt)}
                      </strong>
                    </div>
                    <div style={{ paddingLeft: 22, fontSize: 12, color: "var(--silver)" }}>{z.window}</div>
                    <div style={{ paddingLeft: 22, fontSize: 11.5, color: "var(--text-muted)" }}>{z.description}</div>
                  </label>
                );
              })}
            </div>
          </div>

          {deliveryZone !== "pickup_peace_mall" && deliveryZone !== "pickup_tara_center" && (
            <div>
              <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
                Хүргэлтийн хаяг *
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Дүүрэг, хороо, байр, орц, тоот..."
                className="dark-input"
              />
            </div>
          )}

          {/* 3. Payment Methods (QPay, Pocket Zero, Sono, Bank Card) */}
          <div>
            <span className="eyebrow" style={{ marginBottom: 10 }}>3. ТӨЛБӨРИЙН ХЭЛБЭР</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8 }}>
              {PAYMENT_METHODS.map((pm) => {
                const selected = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    style={{
                      padding: "11px 12px",
                      textAlign: "left",
                      border: selected
                        ? "1px solid var(--crimson-bright)"
                        : "1px solid var(--chrome-line)",
                      background: selected ? "var(--burgundy)" : "var(--card)",
                      color: "var(--text)",
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{pm.label}</div>
                    <div style={{ fontSize: 11, color: "var(--silver)", marginTop: 2 }}>{pm.note}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, color: "var(--silver)", marginBottom: 6 }}>
              Нэмэлт тэмдэглэл
            </label>
            <input value={note} onChange={(e) => setNote(e.target.value)} className="dark-input" />
          </div>

          {/* Terms agreement (verified required on live store) */}
          <label style={{ display: "flex", gap: 9, alignItems: "flex-start", fontSize: 12, color: "var(--silver)", cursor: "pointer" }}>
            <input
              type="checkbox"
              required
              checked={agreedTerms}
              onChange={(e) => setAgreedTerms(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span>
              Асуудалгүй барааг буцаах боломжгүй бөгөөд хэмжээ таарахгүй бол 72 цагийн дотор өөр
              хэмжээ/загвараар солиулах нөхцөлийг зөвшөөрч байна.
            </span>
          </label>

          <button type="submit" className="btn btn-primary" style={{ minHeight: 50 }}>
            <CheckCircle2 size={16} /> PLACE ORDER ({formatMnt(total)})
          </button>
        </form>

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
          <div style={{ display: "grid", gap: 10 }}>
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13, paddingBottom: 8, borderBottom: "1px solid var(--chrome-line)" }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--text-muted)" }}>
                    {item.variantLabel ? `${item.variantLabel} · ` : ""}× {item.quantity}
                  </div>
                </div>
                <strong style={{ flexShrink: 0 }}>{formatMnt(item.unitPrice * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 7, fontSize: 13.5, color: "var(--silver)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Барааны дүн</span>
              <span>{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Хүргэлт ({activeZone.shortLabel})</span>
              <span>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 700, color: "var(--text)", paddingTop: 10, borderTop: "1px solid var(--chrome-line-strong)" }}>
              <span>Нийт</span>
              <span>{formatMnt(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
