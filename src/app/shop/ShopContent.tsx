"use client";

import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data";
import FilterSidebar from "@/components/sections/FilterSidebar";
import ProductCard from "@/components/sections/ProductCard";

export default function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const price = searchParams.get("price") || "";
  const size = searchParams.get("size") || "";

  const filtered = products.filter((p) => {
    if (category && p.category !== category) return false;
    if (price) {
      const [min, max] = price.split("-").map(Number);
      if (p.price < min || p.price > max) return false;
    }
    if (size && !p.sizes.includes(size)) return false;
    return true;
  });

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "96px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 32px" }}>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "8px" }}>
            {category || "All Leagues"}
          </p>
          <h1 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, color: "#F5F5F0", lineHeight: 1.1, marginBottom: "8px" }}>
            {category ? `${category} Jerseys` : "All Jerseys"}
          </h1>
          <p style={{ fontSize: "13px", color: "#888" }}>
            {filtered.length} {filtered.length === 1 ? "kit" : "kits"} available
          </p>
        </div>

        {/* Sidebar + Grid */}
        <div style={{ display: "flex", gap: "48px", alignItems: "flex-start" }}>
          <FilterSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <p style={{ fontSize: "14px", color: "#888" }}>No jerseys match your filters.</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "32px" }}>
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
