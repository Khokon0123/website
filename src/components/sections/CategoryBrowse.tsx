"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Premier League",
    description: "Arsenal, Chelsea, Man City and more",
    count: "180+ kits",
    href: "/shop?category=Premier+League",
  },
  {
    name: "La Liga",
    description: "Real Madrid, Barcelona, Atlético",
    count: "200+ kits",
    href: "/shop?category=La+Liga",
  },
  {
    name: "International",
    description: "England, France, Brazil and beyond",
    count: "120+ kits",
    href: "/shop?category=International",
  },
];

export default function CategoryBrowse() {
  return (
    <section style={{ backgroundColor: "#141414", padding: "96px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <p style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A84C",
            marginBottom: "12px",
          }}>
            Browse By League
          </p>
          <h2 style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            color: "#F5F5F0",
            lineHeight: 1.1,
          }}>
            Find Your League
          </h2>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
        }}>
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "220px",
                padding: "32px",
                backgroundColor: "#0A0A0A",
                border: "1px solid #222222",
                textDecoration: "none",
                transition: "border-color 300ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#222222")}
            >
              <div>
                <div style={{
                  width: "32px",
                  height: "2px",
                  backgroundColor: "#C9A84C",
                  marginBottom: "20px",
                }} />
                <h3 style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "1.375rem",
                  fontWeight: 700,
                  color: "#F5F5F0",
                  marginBottom: "8px",
                  lineHeight: 1.2,
                }}>
                  {cat.name}
                </h3>
                <p style={{
                  fontSize: "13px",
                  color: "#888888",
                  lineHeight: 1.5,
                }}>
                  {cat.description}
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "32px" }}>
                <span style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#888888",
                }}>
                  {cat.count}
                </span>
                <ArrowRight size={16} color="#888888" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
