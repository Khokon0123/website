"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

export default function FeaturedProducts() {
  const trackRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);

  const scroll = (dir: "left" | "right") => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir === "right" ? 300 : -300, behavior: "smooth" });
  };

  return (
    <section style={{ backgroundColor: "#0A0A0A", padding: "80px 0", overflow: "hidden" }}>

      {/* Header row */}
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        padding: "0 32px", marginBottom: "32px",
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "8px" }}>
            Featured
          </p>
          <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "2rem", fontWeight: 700, color: "#F5F5F0", lineHeight: 1.1 }}>
            The Season&apos;s Best
          </h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button onClick={() => scroll("left")} aria-label="Scroll left" style={{ width: 36, height: 36, border: "1px solid #333", background: "none", color: "#888", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ArrowLeft size={14} />
          </button>
          <button onClick={() => scroll("right")} aria-label="Scroll right" style={{ width: 36, height: 36, border: "1px solid #333", background: "none", color: "#888", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ArrowRight size={14} />
          </button>
          <Link href="/shop" style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#888", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
            View All <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Scrollable track */}
      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          paddingLeft: "32px",
          paddingRight: "32px",
          paddingBottom: "4px",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {products.map((product) => (
          <div key={product.id} style={{ flexShrink: 0, width: "260px", scrollSnapAlign: "start" }}>

            {/* Card image */}
            <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", backgroundColor: "#141414", overflow: "hidden", marginBottom: "12px" }}>
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="260px"
                style={{ objectFit: "cover", transition: "transform 400ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />

              {/* Badge */}
              {product.badge && (
                <span style={{
                  position: "absolute", top: 10, left: 10,
                  backgroundColor: product.badge === "SALE" ? "#E53E3E" : "#C9A84C",
                  color: "#0A0A0A", fontSize: "9px", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  padding: "3px 8px", borderRadius: "999px",
                }}>
                  {product.badge}
                </span>
              )}

              {/* Quick add */}
              <button
                onClick={() => addItem(product, product.sizes[2] ?? product.sizes[0])}
                aria-label={`Quick add ${product.name}`}
                style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  backgroundColor: "rgba(10,10,10,0.9)", color: "#F5F5F0",
                  border: "none", padding: "11px", fontSize: "10px", fontWeight: 700,
                  letterSpacing: "0.15em", textTransform: "uppercase",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  cursor: "pointer", opacity: 0, transform: "translateY(6px)",
                  transition: "all 200ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.backgroundColor = "#C9A84C";
                  e.currentTarget.style.color = "#0A0A0A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0";
                  e.currentTarget.style.transform = "translateY(6px)";
                  e.currentTarget.style.backgroundColor = "rgba(10,10,10,0.9)";
                  e.currentTarget.style.color = "#F5F5F0";
                }}
              >
                <ShoppingBag size={11} /> Quick Add
              </button>
            </div>

            {/* Card info */}
            <Link href={`/shop/${product.slug}`} style={{ textDecoration: "none", display: "block" }}>
              <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "4px" }}>
                {product.category}
              </p>
              <p style={{ fontSize: "13px", fontWeight: 500, color: "#F5F5F0", marginBottom: "6px", lineHeight: 1.3 }}>
                {product.name}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "14px", fontWeight: 700, color: "#F5F5F0" }}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <>
                    <span style={{ fontSize: "12px", color: "#888", textDecoration: "line-through" }}>
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span style={{ fontSize: "9px", fontWeight: 700, color: "#E53E3E" }}>
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
