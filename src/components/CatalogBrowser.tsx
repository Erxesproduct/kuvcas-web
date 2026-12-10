"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import {
  GARMENT_CATEGORIES,
  getAllProducts,
  getDistinctSizes,
  getEffectivePricing,
  getGarmentCount,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [garmentType, setGarmentType] = useState<string>(searchParams.get("type") || "");
  const [size, setSize] = useState<string>(searchParams.get("size") || "");
  const [inStockOnly, setInStockOnly] = useState(searchParams.get("instock") === "1");
  const [sort, setSort] = useState<string>(searchParams.get("sort") || "newest");
  const [query, setQuery] = useState<string>(searchParams.get("q") || "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  if (prevSearchKey !== searchKey) {
    setPrevSearchKey(searchKey);
    setGarmentType(searchParams.get("type") || "");
    setSize(searchParams.get("size") || "");
    setInStockOnly(searchParams.get("instock") === "1");
    setSort(searchParams.get("sort") || "newest");
    setQuery(searchParams.get("q") || "");
    setVisibleCount(PAGE_SIZE);
  }

  const sizes = getDistinctSizes();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = getAllProducts().filter((p) => {
      if (garmentType === "womens" && !p.isWomens) return false;
      if (garmentType && garmentType !== "womens" && p.garmentType !== garmentType) {
        return false;
      }
      if (size && !p.sizes.includes(size)) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.garmentType} ${p.description} ${p.sizes.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = getEffectivePricing(a).currentPrice ?? Number.MAX_SAFE_INTEGER;
      const pb = getEffectivePricing(b).currentPrice ?? Number.MAX_SAFE_INTEGER;
      if (sort === "price_asc") return pa - pb;
      if (sort === "price_desc") return pb - pa;
      // Default: newest first, with in-stock surfaced slightly ahead when equal
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    });
  }, [garmentType, size, inStockOnly, sort, query]);

  const activeMeta = GARMENT_CATEGORIES.find((c) => c.slug === garmentType);
  const heading =
    garmentType === "womens"
      ? "WOMEN'S COLLECTION"
      : activeMeta
        ? activeMeta.label
        : query
          ? `SEARCH: “${query}”`
          : "ALL ARCHIVE & DROPS";

  const clearAll = () => {
    setGarmentType("");
    setSize("");
    setInStockOnly(false);
    setQuery("");
    setVisibleCount(PAGE_SIZE);
    router.replace("/products", { scroll: false });
  };

  return (
    <div className="container" style={{ paddingTop: 34, paddingBottom: 64 }}>
      {/* Editorial Header */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: 20,
          borderBottom: "1px solid var(--chrome-line-strong)",
          marginBottom: 22,
        }}
      >
        <div>
          <span className="eyebrow">KUVCAS CATALOG / {filtered.length} PIECES</span>
          <h1
            className="font-display silver-sheen"
            style={{ fontSize: "clamp(32px, 4.4vw, 52px)", margin: "6px 0 0", lineHeight: 1 }}
          >
            {heading}
          </h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, width: "100%", maxWidth: 520 }}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Хайх (Hoodie, Venom, Cargo...)"
            className="dark-input"
            style={{ flex: "1 1 180px" }}
          />
          <select
            aria-label="Хэмжээ"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="dark-input"
            style={{ flex: "0 1 140px" }}
          >
            <option value="">Бүх хэмжээ</option>
            {sizes.slice(0, 14).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            aria-label="Эрэмбэлэх"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="dark-input"
            style={{ flex: "0 1 155px" }}
          >
            <option value="newest">Шинэ нь эхэндээ</option>
            <option value="price_asc">Үнэ өсөхөөр</option>
            <option value="price_desc">Үнэ буурахаар</option>
          </select>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 26 }}>
        <button
          type="button"
          onClick={() => setGarmentType("")}
          style={{
            padding: "8px 14px",
            border: garmentType === "" ? "1px solid var(--text)" : "1px solid var(--chrome-line)",
            background: garmentType === "" ? "var(--text)" : "var(--bg-elevated)",
            color: garmentType === "" ? "#080808" : "var(--silver)",
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: "0.1em",
          }}
        >
          ALL ({getAllProducts().length})
        </button>

        {GARMENT_CATEGORIES.map((cat) => {
          const count = getGarmentCount(cat.slug);
          if (count === 0) return null;
          const active = garmentType === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setGarmentType(cat.slug)}
              style={{
                padding: "8px 14px",
                border: active ? "1px solid var(--crimson)" : "1px solid var(--chrome-line)",
                background: active ? "var(--burgundy)" : "var(--bg-elevated)",
                color: active ? "var(--text)" : "var(--silver)",
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              {cat.label} ({count})
            </button>
          );
        })}

        <label
          style={{
            marginLeft: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            fontSize: 12.5,
            color: "var(--silver)",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          Бэлэн байгаа
        </label>

        {(garmentType || size || query || inStockOnly) && (
          <button
            type="button"
            onClick={clearAll}
            style={{
              padding: "7px 11px",
              background: "none",
              border: "1px solid var(--chrome-line-strong)",
              color: "var(--text)",
              fontSize: 11.5,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <X size={12} /> Цэвэрлэх
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            padding: "56px 24px",
            textAlign: "center",
            background: "var(--card)",
            border: "1px solid var(--chrome-line)",
          }}
        >
          <p style={{ color: "var(--silver)", marginBottom: 16 }}>
            Сонгосон шүүлтүүрт тохирох загвар олдсонгүй.
          </p>
          <button type="button" className="btn btn-primary" onClick={clearAll}>
            БҮХ ЗАГВАР ХАРАХ
          </button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {filtered.slice(0, visibleCount).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {visibleCount < filtered.length && (
            <div style={{ textAlign: "center", marginTop: 38 }}>
              <button
                type="button"
                className="btn btn-silver-outline"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              >
                LOAD MORE ({filtered.length - visibleCount} REMAINING)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
