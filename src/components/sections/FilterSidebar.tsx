"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const categoryOptions = ["Premier League", "La Liga", "International"];
const priceOptions = [
  { label: "Under £85",  value: "0-85"    },
  { label: "£85 – £95", value: "85-95"   },
  { label: "Over £95",  value: "95-999"  },
];
const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];

export default function FilterSidebar() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category") || "";
  const selectedPrice    = searchParams.get("price")    || "";
  const selectedSize     = searchParams.get("size")     || "";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.get(key) === value ? params.delete(key) : params.set(key, value);
      router.push(`/shop?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  const hasFilters = selectedCategory || selectedPrice || selectedSize;

  return (
    <aside style={{ width: "200px", flexShrink: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#F5F5F0" }}>
          Filter
        </span>
        {hasFilters && (
          <button
            onClick={() => router.push("/shop", { scroll: false })}
            style={{ fontSize: "10px", color: "#C9A84C", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.08em" }}
          >
            Clear all
          </button>
        )}
      </div>

      {/* ── League ── */}
      <div style={{ marginBottom: "0", borderTop: "1px solid #222", paddingTop: "20px" }}>
        <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#555", marginBottom: "14px" }}>
          League
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "20px", borderBottom: "1px solid #222" }}>
          {categoryOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => updateFilter("category", cat)}
                style={{
                  background: "none", border: "none", textAlign: "left", cursor: "pointer", padding: 0,
                  fontSize: "13px", color: active ? "#C9A84C" : "#888",
                  fontWeight: active ? 600 : 400,
                  display: "flex", alignItems: "center", gap: "8px",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = "#F5F5F0"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = "#888"; }}
              >
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: active ? "#C9A84C" : "#333", flexShrink: 0, transition: "background-color 150ms ease" }} />
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Price ── */}
      <div style={{ paddingTop: "20px" }}>
        <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#555", marginBottom: "14px" }}>
          Price
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingBottom: "20px", borderBottom: "1px solid #222" }}>
          {priceOptions.map((opt) => {
            const active = selectedPrice === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => updateFilter("price", opt.value)}
                style={{
                  background: "none", border: "none", textAlign: "left", cursor: "pointer", padding: 0,
                  fontSize: "13px", color: active ? "#C9A84C" : "#888",
                  fontWeight: active ? 600 : 400,
                  display: "flex", alignItems: "center", gap: "8px",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = "#F5F5F0"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = "#888"; }}
              >
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: active ? "#C9A84C" : "#333", flexShrink: 0, transition: "background-color 150ms ease" }} />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Size ── */}
      <div style={{ paddingTop: "20px" }}>
        <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#555", marginBottom: "14px" }}>
          Size
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
          {sizeOptions.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                onClick={() => updateFilter("size", size)}
                style={{
                  height: "40px", fontSize: "11px", fontWeight: 500, cursor: "pointer",
                  border: `1px solid ${active ? "#C9A84C" : "#2a2a2a"}`,
                  backgroundColor: active ? "#C9A84C" : "transparent",
                  color: active ? "#0A0A0A" : "#888",
                  transition: "all 150ms ease",
                }}
                onMouseEnter={(e) => { if (!active) { e.currentTarget.style.borderColor = "#555"; e.currentTarget.style.color = "#F5F5F0"; }}}
                onMouseLeave={(e) => { if (!active) { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#888"; }}}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

    </aside>
  );
}
