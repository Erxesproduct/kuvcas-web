"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { formatMnt, getAllProducts, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const QUICK_TAGS = ["HOODIE", "VENOM", "THORN", "REFLECTIVE", "CARGO", "PUFFER", "NECKLACE"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter((p) => `${p.name} ${p.garmentType} ${p.description}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  if (!searchOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setSearchOpen(false)} />
      <div
        role="dialog"
        aria-label="Search KUVCAS"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 95,
          background: "rgba(8, 8, 8, 0.98)",
          borderBottom: "1px solid var(--chrome-line-strong)",
          padding: "24px 0 32px",
        }}
      >
        <div className="container" style={{ maxWidth: 880 }}>
          <form onSubmit={submit} style={{ display: "flex", alignItems: "center", gap: 12, borderBottom: "1px solid var(--chrome-line-strong)", paddingBottom: 12 }}>
            <Search size={19} color="var(--silver)" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ЗАГВАР ХАЙХ — VENOM, THORN, BUTTERFLY, PUFFER, CARGO..."
              style={{
                flex: 1,
                minWidth: 0,
                background: "transparent",
                border: "none",
                color: "var(--text)",
                fontSize: 16,
                outline: "none",
              }}
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(false)}
              aria-label="Хаах"
            >
              <X size={20} />
            </button>
          </form>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  router.push(`/products?q=${encodeURIComponent(tag)}`);
                }}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--chrome-line)",
                  color: "var(--silver)",
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  padding: "5px 11px",
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          {matches.length > 0 && (
            <div style={{ display: "grid", gap: 8, marginTop: 18 }}>
              {matches.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  onClick={() => setSearchOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    padding: "8px 10px",
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--chrome-line)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                    {p.thumbnail && (
                      <Image
                        src={p.thumbnail}
                        alt={p.name}
                        width={42}
                        height={52}
                        quality={65}
                        style={{ width: 42, height: 52, objectFit: "cover", flexShrink: 0 }}
                      />
                    )}
                    <span style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {p.name}
                    </span>
                  </div>
                  <strong style={{ fontSize: 13, flexShrink: 0 }}>
                    {formatMnt(getEffectivePricing(p).currentPrice)}
                  </strong>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
