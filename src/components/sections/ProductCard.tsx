"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div>
      {/* Image container */}
      <Link href={`/shop/${product.slug}`} style={{ textDecoration: "none", display: "block" }}>
        <div style={{ position: "relative", aspectRatio: "3/4", backgroundColor: "#141414", overflow: "hidden", marginBottom: "14px" }}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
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
            onClick={(e) => {
              e.preventDefault();
              addItem(product, product.sizes[2] ?? product.sizes[0]);
            }}
            aria-label={`Quick add ${product.name}`}
            style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              backgroundColor: "rgba(10,10,10,0.92)", color: "#F5F5F0",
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
              e.currentTarget.style.backgroundColor = "rgba(10,10,10,0.92)";
              e.currentTarget.style.color = "#F5F5F0";
            }}
          >
            <ShoppingBag size={11} /> Quick Add
          </button>
        </div>

        {/* Product info */}
        <p style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "4px" }}>
          {product.category}
        </p>
        <p style={{ fontSize: "14px", fontWeight: 500, color: "#F5F5F0", marginBottom: "6px", lineHeight: 1.3, transition: "color 200ms ease" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#F5F5F0")}
        >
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
                {discount}% OFF
              </span>
            </>
          )}
        </div>
      </Link>
    </div>
  );
}
