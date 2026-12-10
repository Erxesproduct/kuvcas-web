import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "About KUVCAS & Flagship Stores | KUVCAS",
  description:
    "KUVCAS — FOR DAILY WEAR. BUILT WITH CARE. Visit our flagship stores at Peace Mall 6F 607 and Tara Center 2F B-235 in Ulaanbaatar.",
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: 38, paddingBottom: 72 }}>
      <div
        style={{
          paddingBottom: 20,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 34,
        }}
      >
        <span className="eyebrow eyebrow-crimson">BRAND IDENTITY</span>
        <h1 className="font-display silver-sheen" style={{ fontSize: "clamp(34px, 5vw, 60px)", margin: "6px 0 0" }}>
          ABOUT KUVCAS
        </h1>
      </div>

      <div className="split-2" style={{ marginBottom: 56 }}>
        <div style={{ display: "grid", gap: 18 }}>
          <span className="eyebrow">{catalog.shop.slogan}</span>
          <h2 className="font-display" style={{ fontSize: "clamp(28px, 3.6vw, 44px)", margin: 0, lineHeight: 1.02 }}>
            NOT MADE TO BLEND IN.
          </h2>
          <p style={{ margin: 0, fontSize: 15, color: "var(--silver)", lineHeight: 1.8 }}>
            KUVCAS бол өөрийнхөөрөө байж, бусдаас өөр байхаас айдаггүй залууст зориулсан Монголын
            орчин үеийн underground streetwear брэнд. Бид өдөр тутмын тав тух, удаан эдэлгээтэй
            материал, зоримог силуэт болон dark silver деталь бүрийг нямбай бүтээдэг.
          </p>
          <div style={{ display: "grid", gap: 8, fontSize: 13.5, color: "var(--silver)" }}>
            <a href={`tel:${catalog.shop.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Phone size={15} color="#D4424F" /> {catalog.shop.phone}
            </a>
            <a href={`mailto:${catalog.shop.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Mail size={15} color="#D4424F" /> {catalog.shop.email}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/products" className="btn btn-primary">
              EXPLORE THE DROP
            </Link>
            <a href={catalog.shop.instagramUrl} target="_blank" rel="noreferrer" className="btn btn-silver-outline">
              INSTAGRAM <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden", border: "1px solid var(--chrome-line-strong)" }}>
          <Image
            src="/images/editorial-dark.webp"
            alt="KUVCAS Editorial"
            fill
            sizes="(max-width: 860px) 100vw, 45vw"
            quality={80}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Verified Flagship Stores */}
      <section>
        <span className="eyebrow">FLAGSHIP LOCATIONS</span>
        <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(26px, 3.4vw, 40px)", margin: "6px 0 22px" }}>
          ULAANBAATAR STORES
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 20 }}>
          {catalog.branches.map((br) => (
            <div
              key={br.id}
              style={{
                background: "var(--card)",
                border: "1px solid var(--chrome-line-strong)",
                overflow: "hidden",
              }}
            >
              {br.image && (
                <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden", background: "#0F0F11" }}>
                  <Image
                    src={br.image}
                    alt={br.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    quality={78}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )}
              <div style={{ padding: 22, display: "grid", gap: 8 }}>
                <h3 className="font-display" style={{ fontSize: 24, margin: 0 }}>{br.name}</h3>
                <div style={{ display: "flex", gap: 8, fontSize: 13.5, color: "var(--silver)" }}>
                  <MapPin size={15} color="#D4424F" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{br.address}</span>
                </div>
                <div style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--text-muted)" }}>
                  <Clock size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{br.hours}</span>
                </div>
                <div style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--text)" }}>
                  <Phone size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                  <a href={`tel:${br.phone}`}>{br.phone}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
