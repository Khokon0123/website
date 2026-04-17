"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Minus, Plus, Ruler } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import ProductCard from "@/components/sections/ProductCard";
import { products } from "@/lib/data";

interface Props { product: Product; }

export default function ProductDetail({ product }: Props) {
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToBag = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    for (let i = 0; i < quantity; i++) addItem(product, selectedSize);
  };

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "80px" }}>

      {/* Breadcrumb */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 32px", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
        {[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop?category=${product.category}` },
        ].map((crumb) => (
          <span key={crumb.href} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Link href={crumb.href} style={{ fontSize: "12px", color: "#888", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F5F5F0")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >{crumb.label}</Link>
            <ChevronRight size={11} color="#555" />
          </span>
        ))}
        <span style={{ fontSize: "12px", color: "#F5F5F0" }}>{product.name}</span>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 32px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>

          {/* LEFT — Images */}
          <div>
            {/* Main image */}
            <div style={{ position: "relative", aspectRatio: "4/5", backgroundColor: "#141414", overflow: "hidden", marginBottom: "12px" }}>
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
              {product.badge && (
                <span style={{
                  position: "absolute", top: 14, left: 14,
                  backgroundColor: product.badge === "SALE" ? "#E53E3E" : "#C9A84C",
                  color: "#0A0A0A", fontSize: "9px", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  padding: "4px 10px", borderRadius: "999px",
                }}>{product.badge}</span>
              )}
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div style={{ display: "flex", gap: "10px" }}>
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} style={{
                    position: "relative", width: "72px", aspectRatio: "1",
                    backgroundColor: "#141414", overflow: "hidden", cursor: "pointer",
                    border: `2px solid ${selectedImage === i ? "#C9A84C" : "transparent"}`,
                    padding: 0,
                  }}>
                    <Image src={img} alt={`View ${i + 1}`} fill sizes="72px" style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Info */}
          <div style={{ paddingTop: "8px" }}>

            {/* Category */}
            <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "12px" }}>
              {product.category}
            </p>

            {/* Name */}
            <h1 style={{ fontFamily: "var(--font-playfair)", fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#F5F5F0", lineHeight: 1.1, marginBottom: "16px" }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[1,2,3,4,5].map((s) => (
                  <span key={s} style={{ fontSize: "13px", color: s <= Math.round(product.rating) ? "#C9A84C" : "#333" }}>★</span>
                ))}
              </div>
              <span style={{ fontSize: "12px", color: "#888" }}>{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "28px" }}>
              <span style={{ fontFamily: "var(--font-playfair)", fontSize: "2rem", fontWeight: 700, color: "#F5F5F0" }}>
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span style={{ fontSize: "1.1rem", color: "#888", textDecoration: "line-through" }}>{formatPrice(product.originalPrice)}</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "#E53E3E", backgroundColor: "rgba(229,62,62,0.12)", padding: "3px 8px", borderRadius: "999px" }}>
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p style={{ fontSize: "14px", color: "#888", lineHeight: 1.7, marginBottom: "28px", paddingBottom: "28px", borderBottom: "1px solid #222" }}>
              {product.description}
            </p>

            {/* Size selector */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F5F5F0" }}>
                  Select Size
                </p>
                <button style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "#888", background: "none", border: "none", cursor: "pointer" }}>
                  <Ruler size={12} /> Size Guide
                </button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {product.sizes.map((size) => (
                  <button key={size} onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    style={{
                      width: "48px", height: "48px", fontSize: "12px", fontWeight: 500, cursor: "pointer",
                      border: `1px solid ${selectedSize === size ? "#C9A84C" : "#333"}`,
                      backgroundColor: selectedSize === size ? "#C9A84C" : "transparent",
                      color: selectedSize === size ? "#0A0A0A" : "#888",
                      transition: "all 200ms ease",
                    }}
                  >{size}</button>
                ))}
              </div>
              {sizeError && <p style={{ fontSize: "12px", color: "#E53E3E", marginTop: "8px" }}>Please select a size.</p>}
            </div>

            {/* Quantity */}
            <div style={{ marginBottom: "28px" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#F5F5F0", marginBottom: "12px" }}>Quantity</p>
              <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #333" }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", color: "#888", cursor: "pointer" }}>
                  <Minus size={14} />
                </button>
                <span style={{ padding: "0 20px", fontSize: "14px", fontWeight: 600, color: "#F5F5F0", minWidth: "60px", textAlign: "center" }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", background: "none", border: "none", color: "#888", cursor: "pointer" }}>
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to bag */}
            <button
              onClick={handleAddToBag}
              style={{
                width: "100%", padding: "16px", marginBottom: "12px",
                backgroundColor: "#C9A84C", color: "#0A0A0A",
                border: "none", fontSize: "12px", fontWeight: 700,
                letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer",
                transition: "background-color 200ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A07830")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
            >
              Add to Bag — {formatPrice(product.price * quantity)}
            </button>

            {/* Shipping info */}
            <div style={{ borderTop: "1px solid #222", paddingTop: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "Free shipping", desc: "On orders over £75" },
                { label: "Free returns", desc: "Within 30 days" },
                { label: "Secure checkout", desc: "Visa, Mastercard, PayPal, Klarna" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#C9A84C", marginTop: "5px", flexShrink: 0 }} />
                  <p style={{ fontSize: "13px", color: "#888", lineHeight: 1.5 }}>
                    <span style={{ color: "#F5F5F0", fontWeight: 500 }}>{item.label}</span> — {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        {product.reviews.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "64px", borderTop: "1px solid #222" }}>
            <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.75rem", fontWeight: 700, color: "#F5F5F0", marginBottom: "32px" }}>
              Customer Reviews
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
              {product.reviews.map((review) => (
                <div key={review.id} style={{ backgroundColor: "#141414", border: "1px solid #222", padding: "24px" }}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "12px" }}>
                    {[1,2,3,4,5].map((s) => (
                      <span key={s} style={{ fontSize: "13px", color: s <= review.rating ? "#C9A84C" : "#333" }}>★</span>
                    ))}
                  </div>
                  <p style={{ fontSize: "14px", color: "#F5F5F0", lineHeight: 1.6, marginBottom: "16px" }}>
                    &ldquo;{review.body}&rdquo;
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, color: "#C9A84C" }}>{review.author}</span>
                    <span style={{ fontSize: "12px", color: "#888" }}>
                      {new Date(review.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: "80px", paddingTop: "64px", borderTop: "1px solid #222" }}>
            <h2 style={{ fontFamily: "var(--font-playfair)", fontSize: "1.75rem", fontWeight: 700, color: "#F5F5F0", marginBottom: "32px" }}>
              You May Also Like
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "32px" }}>
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
