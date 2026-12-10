"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  GARMENT_CATEGORIES,
  catalog,
  getGarmentCount,
  getVerifiedCampaigns,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, orders, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string>("hoodies");
  const [mobileOpen, setMobileOpen] = useState(false);

  const campaigns = getVerifiedCampaigns();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeCategory =
    GARMENT_CATEGORIES.find((c) => c.slug === activeSlug) || GARMENT_CATEGORIES[0];

  const marqueeText =
    "KUVCAS — NOT MADE TO BLEND IN — FOR DAILY WEAR. BUILT WITH CARE — PEACE MALL 6F · TARA CENTER 2F";

  return (
    <>
      {/* TOP THIN MARQUEE STRIP */}
      <div className="top-marquee" aria-label="Брэндийн уриа">
        <div className="top-marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* SIGNATURE DARK SILVER LUXURY HEADER */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          {/* LEFT: Mobile Menu Trigger + KUVCAS Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>

            <Link href="/" className="brand-wordmark-wrap" onClick={() => setMegaOpen(false)}>
              {catalog.shop.logo && (
                <span className="brand-emblem">
                  <Image
                    src={catalog.shop.logo}
                    alt="KUVCAS"
                    width={34}
                    height={34}
                    priority
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </span>
              )}
              <span className="brand-wordmark silver-sheen">KUVCAS</span>
            </Link>
          </div>

          {/* CENTER: Manrope Medium 500 Mongolian Primary Navigation */}
          <nav className="desktop-nav" aria-label="Үндсэн цэс">
            <Link
              href="/products?sort=newest"
              onClick={() => setMegaOpen(false)}
              className={`nav-link ${pathname === "/products" ? "active" : ""}`}
            >
              ШИНЭ ЗАГВАР
            </Link>
            <button
              type="button"
              className={`nav-link ${megaOpen ? "active" : ""}`}
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((o) => !o)}
            >
              ХУВЦАС <ChevronDown size={13} />
            </button>
            <Link
              href="/products?type=beanies"
              onClick={() => setMegaOpen(false)}
              className="nav-link"
            >
              МАЛГАЙ
            </Link>
            <Link
              href="/products?type=accessories"
              onClick={() => setMegaOpen(false)}
              className="nav-link"
            >
              ГОЁЛ ЧИМЭГЛЭЛ
            </Link>
            <button
              type="button"
              className={`nav-link ${megaOpen ? "active" : ""}`}
              onClick={() => {
                setActiveSlug("hoodies");
                setMegaOpen((o) => !o);
              }}
            >
              КОЛЛЕКЦ
            </button>
            <Link
              href="/about"
              onClick={() => setMegaOpen(false)}
              className={`nav-link ${pathname === "/about" ? "active" : ""}`}
            >
              БИДНИЙ ТУХАЙ
            </Link>
          </nav>

          {/* RIGHT: Search, Orders/Account, Wishlist, Shopping Bag */}
          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Хайлт"
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={18} />
            </button>
            <Link
              href="/orders"
              className="icon-btn"
              aria-label="Миний захиалга"
              onClick={() => setMegaOpen(false)}
            >
              <ClipboardList size={18} />
              {orders.length > 0 && <span className="badge-count">{orders.length}</span>}
            </Link>
            <Link
              href="/wishlist"
              className="icon-btn"
              aria-label="Хадгалсан"
              onClick={() => setMegaOpen(false)}
            >
              <Heart size={18} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Сагс"
              onClick={() => {
                setMegaOpen(false);
                setCartOpen(true);
              }}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN DARK MEGA MENU — Manrope 600 / 500 / 400 */}
      {megaOpen && (
        <div className="fullscreen-mega" role="dialog" aria-label="KUVCAS Ангилал">
          <div
            className="container"
            style={{
              paddingTop: 32,
              paddingBottom: 48,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 0.85fr) minmax(0, 0.95fr)",
              gap: 40,
              alignItems: "start",
            }}
          >
            {/* LEFT: 01 — 08 Large Manrope SemiBold Mongolian Categories */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span className="eyebrow">АНГИЛАЛ / 01–08</span>
                <button
                  type="button"
                  onClick={() => setMegaOpen(false)}
                  style={{
                    background: "none",
                    border: "1px solid var(--chrome-line-strong)",
                    color: "var(--text)",
                    padding: "5px 12px",
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.12em",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  ХААХ <X size={13} />
                </button>
              </div>

              <div>
                {GARMENT_CATEGORIES.map((cat) => {
                  const isActive = cat.slug === activeCategory.slug;
                  return (
                    <Link
                      key={cat.slug}
                      href={`/products?type=${cat.slug}`}
                      onMouseEnter={() => setActiveSlug(cat.slug)}
                      onFocus={() => setActiveSlug(cat.slug)}
                      onClick={() => setMegaOpen(false)}
                      className={`mega-cat-btn ${isActive ? "active" : ""}`}
                    >
                      <span>
                        <span className="mega-cat-num">{cat.index}</span>
                        {cat.label}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 400,
                          color: "var(--text-muted)",
                          letterSpacing: "0.06em",
                        }}
                      >
                        ({getGarmentCount(cat.slug)})
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* CENTER: Secondary Links (Manrope Medium 16–19px) + Signature Lines */}
            <div style={{ paddingTop: 28, display: "grid", gap: 28 }}>
              <div>
                <div
                  style={{
                    fontSize: 11.5,
                    fontWeight: 400,
                    letterSpacing: "0.14em",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  {activeCategory.label} · {activeCategory.mnLabel}
                </div>
                <div style={{ display: "grid", gap: 11 }}>
                  <Link
                    href={`/products?type=${activeCategory.slug}`}
                    onClick={() => setMegaOpen(false)}
                    style={{ fontSize: 18, fontWeight: 500, color: "var(--text)" }}
                  >
                    Бүгдийг үзэх ({getGarmentCount(activeCategory.slug)})
                  </Link>
                  {activeCategory.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      href={`/products?type=${activeCategory.slug}&q=${encodeURIComponent(sub.split(" ")[0])}`}
                      onClick={() => setMegaOpen(false)}
                      style={{ fontSize: 16.5, fontWeight: 500, color: "var(--silver)" }}
                    >
                      {sub}
                    </Link>
                  ))}
                  <Link
                    href="/products?type=womens"
                    onClick={() => setMegaOpen(false)}
                    style={{ fontSize: 16.5, fontWeight: 500, color: "var(--silver)" }}
                  >
                    Эмэгтэй коллекц ({getGarmentCount("womens")})
                  </Link>
                </div>
              </div>

              <div style={{ paddingTop: 22, borderTop: "1px solid var(--chrome-line)" }}>
                <div
                  style={{
                    fontSize: 11.5,
                    fontWeight: 400,
                    letterSpacing: "0.14em",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  ОНЦЛОХ ЦУГЛУУЛГА
                </div>
                <div style={{ display: "grid", gap: 9 }}>
                  {campaigns.map((camp) => (
                    <Link
                      key={camp.slug}
                      href={`/products/${camp.product.id}`}
                      onClick={() => setMegaOpen(false)}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        fontSize: 16,
                        fontWeight: 500,
                        color: "var(--text)",
                      }}
                    >
                      <span>{camp.title}</span>
                      <span style={{ fontSize: 11, fontWeight: 400, color: "var(--text-muted)" }}>
                        {camp.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Dark Campaign Image with Controlled Crimson Accent Light */}
            <div
              style={{
                position: "relative",
                aspectRatio: "4 / 5",
                background: "#101012",
                border: "1px solid var(--chrome-line-strong)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 24,
              }}
            >
              <Image
                src={activeCategory.editorialImage}
                alt={activeCategory.label}
                fill
                sizes="380px"
                quality={75}
                style={{
                  objectFit: "cover",
                  objectPosition:
                    activeCategory.editorialImage.includes("hero-campaign")
                      ? "90% 50%"
                      : activeCategory.editorialImage.includes("hero-kuvcas")
                        ? "68% 20%"
                        : "center",
                  opacity: 0.72,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle at 90% 18%, rgba(142, 16, 28, 0.34), transparent 52%), linear-gradient(180deg, rgba(8,8,8,0.12) 0%, rgba(8,8,8,0.92) 100%)",
                }}
              />
              <div style={{ position: "relative", zIndex: 1, display: "grid", gap: 10 }}>
                <span className="eyebrow">
                  {activeCategory.index} / {activeCategory.label}
                </span>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    fontWeight: 400,
                    color: "rgba(241,240,237,0.84)",
                    lineHeight: 1.55,
                  }}
                >
                  {activeCategory.phrase}
                </p>
                <Link
                  href={`/products?type=${activeCategory.slug}`}
                  onClick={() => setMegaOpen(false)}
                  className="btn btn-primary"
                  style={{ minHeight: 40, width: "fit-content", marginTop: 4 }}
                >
                  EXPLORE <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN MOBILE NAVIGATION MENU */}
      {mobileOpen && (
        <>
          <div className="overlay-backdrop" onClick={() => setMobileOpen(false)} />
          <aside className="drawer-panel drawer-panel-left">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderBottom: "1px solid var(--chrome-line-strong)",
              }}
            >
              <span className="brand-wordmark silver-sheen" style={{ fontSize: 21 }}>
                KUVCAS
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Хаах"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "14px 20px 28px", display: "grid", gap: 2 }}>
              <Link
                href="/products?sort=newest"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "14px 0",
                  fontSize: 15.5,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "#D4424F",
                  borderBottom: "1px solid var(--chrome-line)",
                }}
              >
                ШИНЭ ЗАГВАР / БҮГД ({catalog.products.length})
              </Link>
              {GARMENT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?type=${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    padding: "13px 0",
                    fontSize: 15,
                    fontWeight: 500,
                    letterSpacing: "0.04em",
                    borderBottom: "1px solid var(--chrome-line)",
                  }}
                >
                  <span>
                    <span style={{ color: "var(--text-muted)", fontSize: 11, marginRight: 10 }}>
                      {cat.index}
                    </span>
                    {cat.label}
                  </span>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {getGarmentCount(cat.slug)}
                  </span>
                </Link>
              ))}
              <Link
                href="/products?type=womens"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "13px 0",
                  fontSize: 15,
                  fontWeight: 500,
                  borderBottom: "1px solid var(--chrome-line)",
                }}
              >
                ЭМЭГТЭЙ КОЛЛЕКЦ
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "13px 0",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--silver)",
                  borderBottom: "1px solid var(--chrome-line)",
                }}
              >
                БИДНИЙ ТУХАЙ БА САЛБАРУУД
              </Link>
              <Link
                href="/delivery"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "13px 0",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--silver)",
                }}
              >
                ХҮРГЭЛТ БА 72 ЦАГИЙН СОЛИЛЦОО
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
