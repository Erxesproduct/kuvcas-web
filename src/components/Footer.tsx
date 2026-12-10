import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  const { shop } = catalog;

  return (
    <footer className="site-footer">
      {/* Subtle oversized background KUVCAS wordmark */}
      <div
        aria-hidden="true"
        className="font-display"
        style={{
          position: "absolute",
          left: "50%",
          bottom: -24,
          transform: "translateX(-50%)",
          fontSize: "clamp(110px, 22vw, 310px)",
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: "rgba(212, 214, 220, 0.032)",
          lineHeight: 0.85,
          pointerEvents: "none",
          userSelect: "none",
          whiteSpace: "nowrap",
          zIndex: 0,
        }}
      >
        KUVCAS
      </div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Editorial Brand Statement Strip */}
        <div
          style={{
            padding: "46px 0 36px",
            borderBottom: "1px solid var(--chrome-line)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 20,
          }}
        >
          <div>
            <span className="eyebrow">{shop.slogan}</span>
            <h2
              className="font-display silver-sheen"
              style={{
                fontSize: "clamp(32px, 5vw, 58px)",
                margin: "8px 0 0",
                lineHeight: 0.96,
              }}
            >
              NOT MADE TO BLEND IN.
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href={shop.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-silver-outline"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 11.5 }}
            >
              Instagram <ArrowUpRight size={13} />
            </a>
            <a
              href={shop.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-silver-outline"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 11.5 }}
            >
              Facebook <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* Structured Manrope Navigation Columns */}
        <div className="footer-grid">
          <div>
            <div className="footer-col-title">KUVCAS БРЭНД</div>
            <p
              style={{
                margin: "0 0 16px",
                fontSize: 13.5,
                fontWeight: 400,
                color: "var(--text-muted)",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              Өөрийнхөөрөө байж, бусдаас ялгарах орчин үеийн streetwear хувцасны Монгол брэнд.{" "}
              {shop.slogan}
            </p>
            <div style={{ display: "grid", gap: 6, fontSize: 13, color: "var(--silver)", fontWeight: 400 }}>
              <a href={`tel:${shop.phone}`}>Утас: {shop.phone}</a>
              <a href={`mailto:${shop.email}`}>Имэйл: {shop.email}</a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">ДЭЛГҮҮР</div>
            <ul className="footer-links">
              <li><Link href="/products?sort=newest">Шинэ загвар</Link></li>
              <li><Link href="/products?type=hoodies">Малгайтай цамц</Link></li>
              <li><Link href="/products?type=t-shirts">Футболк</Link></li>
              <li><Link href="/products?type=jackets">Гадуур хувцас</Link></li>
              <li><Link href="/products?type=pants">Өмд &amp; Карго</Link></li>
              <li><Link href="/products?type=beanies">Малгай</Link></li>
              <li><Link href="/products?type=accessories">Гоёл чимэглэл</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">ТУСЛАМЖ &amp; МЭДЭЭЛЭЛ</div>
            <ul className="footer-links">
              <li><Link href="/about">Бидний тухай</Link></li>
              <li><Link href="/delivery">Хүргэлт (24–48 цаг · 9,000₮)</Link></li>
              <li><Link href="/delivery#exchange">72 цагийн хэмжээ солилцоо</Link></li>
              <li><Link href="/orders">Миний захиалга</Link></li>
              <li><Link href="/wishlist">Хадгалсан загварууд</Link></li>
              <li>
                <a href={shop.youtubeUrl} target="_blank" rel="noreferrer">
                  YouTube
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">САЛБАР ДЭЛГҮҮРҮҮД</div>
            <div style={{ display: "grid", gap: 14, fontSize: 13, fontWeight: 400, color: "var(--silver)" }}>
              <div>
                <div style={{ color: "var(--text)", fontWeight: 600 }}>PEACE MALL — 6 давхар, 607</div>
                <div style={{ color: "var(--text-muted)", marginTop: 2 }}>
                  Чингэлтэй дүүрэг, 3-р хороо · 12:00 – 20:00
                </div>
              </div>
              <div>
                <div style={{ color: "var(--text)", fontWeight: 600 }}>TARA CENTER — 2 давхар, B-235</div>
                <div style={{ color: "var(--text-muted)", marginTop: 2 }}>
                  Хан-Уул дүүрэг, 15-р хороо · 12:00 – 20:00
                </div>
              </div>
              <div style={{ fontSize: 11.5, color: "var(--text-muted)", paddingTop: 6, borderTop: "1px solid var(--chrome-line)" }}>
                Төлбөр: QPay · Pocket Zero · Sono · Банкны карт
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "22px 0 32px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            fontSize: 12,
            fontWeight: 400,
            color: "var(--text-muted)",
          }}
        >
          <div>© {new Date().getFullYear()} KUVCAS. Бүх эрх хуулиар хамгаалагдсан.</div>
          <div>Улаанбаатар хот · {shop.slogan}</div>
        </div>
      </div>
    </footer>
  );
}
