import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import {
  GARMENT_CATEGORIES,
  catalog,
  formatMnt,
  getEffectivePricing,
  getGarmentCount,
  getHomepageCurated,
  getProductsByGarment,
  getVerifiedCampaigns,
} from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const { newDrop, silverAccessories, readyToShip } = getHomepageCurated();
  const campaigns = getVerifiedCampaigns();

  const posterCategories = [
    ...GARMENT_CATEGORIES.filter((c) => c.slug !== "shorts"),
    {
      slug: "womens" as const,
      index: "08",
      label: "WOMEN'S",
      mnLabel: "Эмэгтэй коллекц",
      phrase: "REFINED DARK STREET SILHOUETTES.",
      editorialImage: "/images/hero-campaign.jpg",
      subcategories: [],
    },
  ];

  const featuredLead = newDrop[0];
  const featuredSecondary = newDrop[1];
  const dropGridRest = newDrop.slice(2, 6);

  return (
    <div>
      {/* HERO — THE DARK CAMPAIGN (User's Dark Chrome & Crimson Hooded Streetwear Visual) */}
      <section
        style={{
          position: "relative",
          minHeight: "min(620px, 78vh)",
          background: "#080808",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          borderBottom: "1px solid var(--chrome-line-strong)",
        }}
      >
        <img
          src="/images/hero-kuvcas.jpg"
          alt="KUVCAS Dark Silver Streetwear Campaign"
          fetchPriority="high"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "64% 22%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(92deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.68) 44%, rgba(8,8,8,0.18) 100%), linear-gradient(180deg, rgba(8,8,8,0.22) 0%, rgba(8,8,8,0.72) 100%)",
          }}
        />

        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 2,
            paddingTop: 56,
            paddingBottom: 56,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ width: 26, height: 1, background: "var(--crimson-bright)" }} />
              <span className="eyebrow">KUVCAS / NEW VISUAL ERA</span>
            </div>

            <h1
              className="font-display silver-sheen"
              style={{
                fontSize: "clamp(48px, 7.6vw, 94px)",
                lineHeight: 0.94,
                margin: 0,
                letterSpacing: "0.025em",
              }}
            >
              NOT MADE
              <br />
              TO BLEND IN.
            </h1>

            <p
              style={{
                margin: "20px 0 30px",
                fontSize: "clamp(15px, 1.5vw, 18px)",
                color: "rgba(241, 240, 237, 0.84)",
                maxWidth: 460,
                lineHeight: 1.6,
                fontWeight: 400,
              }}
            >
              Өөрийнхөөрөө бай. Бусдаас өөр байхаас бүү ай.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="#new-drop" className="btn btn-primary" style={{ minHeight: 48 }}>
                EXPLORE THE DROP <ArrowRight size={15} />
              </Link>
              <Link href="/products" className="btn btn-silver-outline" style={{ minHeight: 48 }}>
                SHOP ALL ({catalog.products.length})
              </Link>
            </div>

            <div
              style={{
                marginTop: 34,
                paddingTop: 18,
                borderTop: "1px solid var(--chrome-line)",
                display: "flex",
                flexWrap: "wrap",
                gap: "10px 26px",
                fontSize: 11.5,
                letterSpacing: "0.14em",
                color: "var(--silver)",
                textTransform: "uppercase",
              }}
            >
              <span>{catalog.shop.slogan}</span>
              <span>PEACE MALL 6F · TARA CENTER 2F</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01 — NEW DROP / 001 (Asymmetric Editorial Showcase) */}
      <section id="new-drop" className="container" style={{ paddingTop: 72 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            paddingBottom: 18,
            borderBottom: "1px solid var(--chrome-line-strong)",
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow eyebrow-crimson">SEASONAL ARCHIVE · 2026</span>
            <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(30px, 4vw, 48px)", margin: "4px 0 0" }}>
              NEW DROP / 001
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.14em", color: "var(--silver-bright)" }}
          >
            VIEW FULL DROP →
          </Link>
        </div>

        {/* Asymmetric Editorial Top Row */}
        {featuredLead && featuredSecondary && (
          <div className="editorial-drop-grid" style={{ marginBottom: 20 }}>
            {/* Large Primary Feature Piece */}
            <Link
              href={`/products/${featuredLead.id}`}
              style={{
                position: "relative",
                aspectRatio: "4 / 5",
                background: "var(--card)",
                border: "1px solid var(--chrome-line-strong)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 22,
              }}
            >
              {featuredLead.thumbnail && (
                <img
                  src={featuredLead.thumbnail}
                  alt={featuredLead.name}
                  referrerPolicy="no-referrer"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(8,8,8,0.05) 45%, rgba(8,8,8,0.92) 100%)",
                }}
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="eyebrow">DROP 001 / KEY PIECE</span>
                <h3 style={{ margin: "6px 0 4px", fontSize: 18, fontWeight: 600, textTransform: "uppercase" }}>
                  {featuredLead.name}
                </h3>
                <strong style={{ fontSize: 16, color: "var(--silver-bright)" }}>
                  {formatMnt(getEffectivePricing(featuredLead).currentPrice)}
                </strong>
              </div>
            </Link>

            {/* Secondary Model Feature Piece */}
            <Link
              href={`/products/${featuredSecondary.id}`}
              style={{
                position: "relative",
                aspectRatio: "4 / 5",
                background: "var(--card)",
                border: "1px solid var(--chrome-line)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 22,
              }}
            >
              {featuredSecondary.thumbnail && (
                <img
                  src={featuredSecondary.thumbnail}
                  alt={featuredSecondary.name}
                  referrerPolicy="no-referrer"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(8,8,8,0.05) 45%, rgba(8,8,8,0.92) 100%)",
                }}
              />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="eyebrow">PREMIUM HEAVYWEIGHT</span>
                <h3 style={{ margin: "6px 0 4px", fontSize: 17, fontWeight: 600, textTransform: "uppercase" }}>
                  {featuredSecondary.name}
                </h3>
                <strong style={{ fontSize: 15.5, color: "var(--silver-bright)" }}>
                  {formatMnt(getEffectivePricing(featuredSecondary).currentPrice)}
                </strong>
              </div>
            </Link>

            {/* Typography Campaign Manifesto Panel */}
            <div
              style={{
                background:
                  "radial-gradient(circle at 85% 18%, rgba(142, 16, 28, 0.25), transparent 54%), linear-gradient(160deg, #151518 0%, #0A0A0C 100%)",
                border: "1px solid var(--chrome-line-strong)",
                padding: 28,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div>
                <span className="eyebrow">MANIFESTO / 001</span>
                <h3
                  className="font-display silver-sheen"
                  style={{ fontSize: "clamp(30px, 3vw, 44px)", lineHeight: 0.98, margin: "14px 0 12px" }}
                >
                  DARKNESS.
                  <br />
                  PRECISION.
                  <br />
                  POWER.
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--silver)", lineHeight: 1.7 }}>
                  Own your dark side. Built for Mongolia&apos;s streets with heavyweight fabrics,
                  brushed silver motifs, and unmistakable silhouette attitude.
                </p>
              </div>
              <Link href="/products?sort=newest" className="btn btn-crimson" style={{ width: "fit-content" }}>
                SHOP DROP 001 <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}

        {/* 4-Column Product Grid for remaining signature drop items */}
        <div className="product-grid">
          {dropGridRest.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SECTION 02 — PRODUCT CATEGORIES (Underground Campaign Posters) */}
      <section className="container" style={{ paddingTop: 78 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            paddingBottom: 18,
            borderBottom: "1px solid var(--chrome-line-strong)",
            marginBottom: 24,
          }}
        >
          <div>
            <span className="eyebrow">CATEGORIES / 01–08</span>
            <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(28px, 3.8vw, 44px)", margin: "4px 0 0" }}>
              SHOP BY SILHOUETTE
            </h2>
          </div>
          <Link href="/products" style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.14em", color: "var(--silver)" }}>
            ALL CATEGORIES →
          </Link>
        </div>

        <div className="category-poster-grid">
          {posterCategories.map((cat) => {
            const items = getProductsByGarment(cat.slug);
            const sampleImg = items.find((i) => Boolean(i.thumbnail))?.thumbnail || cat.editorialImage;
            const count = getGarmentCount(cat.slug);
            if (count === 0) return null;
            return (
              <Link
                key={cat.slug}
                href={`/products?type=${cat.slug}`}
                style={{
                  position: "relative",
                  aspectRatio: "3 / 4",
                  background: "var(--card)",
                  border: "1px solid var(--chrome-line)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: 18,
                }}
              >
                <img
                  src={sampleImg}
                  alt={cat.label}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.78 }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, rgba(8,8,8,0.08) 38%, rgba(8,8,8,0.92) 100%)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <span className="eyebrow">{cat.index} · {count} PIECES</span>
                  <h3 className="font-display" style={{ fontSize: 26, margin: "4px 0 2px", color: "var(--text)" }}>
                    {cat.label}
                  </h3>
                  <div style={{ fontSize: 12, color: "var(--silver)" }}>{cat.mnLabel}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 03 — COLLECTION CAMPAIGNS (Verified Signature Pieces) */}
      {campaigns.length > 0 && (
        <section
          style={{
            marginTop: 78,
            background: "var(--bg-elevated)",
            borderTop: "1px solid var(--chrome-line-strong)",
            borderBottom: "1px solid var(--chrome-line-strong)",
            padding: "64px 0",
          }}
        >
          <div className="container">
            <div style={{ marginBottom: 26 }}>
              <span className="eyebrow eyebrow-crimson">VISUAL DIRECTIONS</span>
              <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(28px, 3.8vw, 46px)", margin: "4px 0 0" }}>
                SIGNATURE PIECES
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                gap: 16,
              }}
            >
              {campaigns.map((camp) => (
                <Link
                  key={camp.slug}
                  href={`/products/${camp.product.id}`}
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--chrome-line)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ aspectRatio: "4 / 4.6", overflow: "hidden", background: "#0E0E10" }}>
                    {camp.product.thumbnail && (
                      <img
                        src={camp.product.thumbnail}
                        alt={camp.product.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    )}
                  </div>
                  <div style={{ padding: 16, display: "grid", gap: 6 }}>
                    <span className="eyebrow eyebrow-crimson">{camp.subtitle}</span>
                    <h3 className="font-display" style={{ fontSize: 24, margin: 0 }}>
                      {camp.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.55 }}>
                      {camp.description}
                    </p>
                    <div style={{ paddingTop: 8, marginTop: 4, borderTop: "1px solid var(--chrome-line)", display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
                      <strong style={{ color: "var(--text)" }}>
                        {formatMnt(getEffectivePricing(camp.product).currentPrice)}
                      </strong>
                      <span style={{ color: "var(--silver)" }}>VIEW →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 04 — DARK SILVER OBJECTS & IN-STOCK ESSENTIALS */}
      {silverAccessories.length > 0 && (
        <section className="container" style={{ paddingTop: 72 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 14,
              paddingBottom: 18,
              borderBottom: "1px solid var(--chrome-line-strong)",
              marginBottom: 24,
            }}
          >
            <div>
              <span className="eyebrow">DARK SILVER &amp; HEADWEAR</span>
              <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(28px, 3.8vw, 44px)", margin: "4px 0 0" }}>
                OBJECTS &amp; ACCESSORIES
              </h2>
            </div>
            <Link href="/products?type=accessories" style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.14em", color: "var(--silver)" }}>
              SHOP ACCESSORIES →
            </Link>
          </div>
          <div className="product-grid">
            {silverAccessories.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 05 — READY TO SHIP IN STOCK */}
      {readyToShip.length > 0 && (
        <section className="container" style={{ paddingTop: 72 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 14,
              paddingBottom: 18,
              borderBottom: "1px solid var(--chrome-line-strong)",
              marginBottom: 24,
            }}
          >
            <div>
              <span className="eyebrow">24–48H ULAANBAATAR DISPATCH</span>
              <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(28px, 3.8vw, 44px)", margin: "4px 0 0" }}>
                READY TO WEAR
              </h2>
            </div>
            <Link href="/products?instock=1" style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.14em", color: "var(--silver)" }}>
              SHOP IN STOCK →
            </Link>
          </div>
          <div className="product-grid">
            {readyToShip.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 06 — INSIDE THE DARK (Editorial Lookbook + Official Social + Flagship Stores) */}
      <section className="container" style={{ paddingTop: 84 }}>
        <div
          className="split-2"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--chrome-line-strong)",
            padding: "clamp(22px, 4vw, 48px)",
          }}
        >
          <div style={{ display: "grid", gap: 18 }}>
            <span className="eyebrow eyebrow-crimson">KUVCAS WORLD · EDITORIAL</span>
            <h2 className="font-display silver-sheen" style={{ fontSize: "clamp(32px, 4.2vw, 54px)", margin: 0, lineHeight: 0.96 }}>
              INSIDE THE DARK.
            </h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--silver)", lineHeight: 1.75 }}>
              KUVCAS нь өдөр тутмын тав тух, өвөрмөц силуэт, бие даасан илэрхийллийг нэгтгэсэн
              Монголын underground streetwear брэнд. Бидний шинэ drop, lookbook зураг авалт болон
              хязгаарлагдмал цуглуулгыг албан ёсны сувгуудаар дагаарай.
            </p>

            {/* Verified Physical Flagship Stores */}
            <div style={{ display: "grid", gap: 12, paddingTop: 8, borderTop: "1px solid var(--chrome-line)" }}>
              {catalog.branches.map((br) => (
                <div key={br.id} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <MapPin size={16} color="#D4424F" style={{ flexShrink: 0, marginTop: 3 }} />
                  <div style={{ fontSize: 13 }}>
                    <strong style={{ color: "var(--text)" }}>{br.name}</strong>
                    <div style={{ color: "var(--silver)" }}>{br.address}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 12 }}>{br.hours} · {br.phone}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
              <a
                href={catalog.shop.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                @KUVCAS INSTAGRAM <ArrowUpRight size={14} />
              </a>
              <a
                href={catalog.shop.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-silver-outline"
              >
                FACEBOOK OFFICIAL <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ aspectRatio: "3 / 4", overflow: "hidden", border: "1px solid var(--chrome-line)" }}>
              <img
                src="/images/editorial-dark.jpg"
                alt="KUVCAS Editorial Lookbook"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ aspectRatio: "3 / 4", overflow: "hidden", border: "1px solid var(--chrome-line)" }}>
              <img
                src="/images/hero-campaign.jpg"
                alt="KUVCAS Streetwear Campaign"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
