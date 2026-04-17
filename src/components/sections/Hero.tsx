"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const stats = [
  { value: "500+", label: "Official Kits" },
  { value: "3",    label: "Top Leagues"  },
  { value: "48h",  label: "Delivery"     },
  { value: "4.9★", label: "Avg Rating"   },
];

export default function Hero() {
  return (
    <section style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#0A0A0A",
      paddingTop: "80px",
      overflow: "hidden",
    }}>

      {/* Radial glow */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 50% at 50% 35%, rgba(201,168,76,0.07) 0%, transparent 70%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 1,
        display: "flex", flexDirection: "column", alignItems: "center",
        textAlign: "center", padding: "0 24px", width: "100%", maxWidth: "800px",
        gap: "32px",
      }}>

        {/* Eyebrow */}
        <span style={{
          fontSize: "10px", fontWeight: 600, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "#C9A84C",
          border: "1px solid rgba(201,168,76,0.3)", padding: "8px 16px",
          animation: "heroFade 0.6s ease-out 0ms both",
        }}>
          Official &amp; Custom Jerseys
        </span>

        {/* Headline */}
        <h1 style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "clamp(3.5rem, 9vw, 7rem)",
          fontWeight: 700, lineHeight: 1,
          color: "#F5F5F0", letterSpacing: "-0.02em",
          animation: "heroFade 0.6s ease-out 100ms both",
        }}>
          Wear Your<br />
          <span style={{ color: "#C9A84C" }}>Allegiance.</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: "1rem", color: "#888888", lineHeight: 1.7,
          maxWidth: "380px",
          animation: "heroFade 0.6s ease-out 200ms both",
        }}>
          Premier League · La Liga · International.<br />
          Official kits, delivered to your door.
        </p>

        {/* CTAs */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "center", gap: "12px",
          animation: "heroFade 0.6s ease-out 300ms both",
        }}>
          <Link href="/shop" style={{
            display: "flex", alignItems: "center", gap: "8px",
            backgroundColor: "#C9A84C", color: "#0A0A0A",
            padding: "14px 32px", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.18em", textTransform: "uppercase",
            textDecoration: "none", whiteSpace: "nowrap",
          }}>
            Shop All Jerseys <ArrowRight size={13} />
          </Link>
          <Link href="/shop?category=Premier+League" style={{
            display: "flex", alignItems: "center",
            padding: "14px 32px", fontSize: "11px", fontWeight: 700,
            letterSpacing: "0.18em", textTransform: "uppercase",
            border: "1px solid #C9A84C", color: "#C9A84C",
            textDecoration: "none", whiteSpace: "nowrap",
          }}>
            Premier League
          </Link>
        </div>

        {/* Divider */}
        <div style={{
          width: "100%", maxWidth: "560px", height: "1px",
          backgroundColor: "#222222",
          animation: "heroFade 0.6s ease-out 400ms both",
        }} />

        {/* Stats */}
        <div style={{
          width: "100%", maxWidth: "560px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px",
          animation: "heroFade 0.6s ease-out 500ms both",
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
              <span style={{ fontFamily: "var(--font-playfair)", fontSize: "1.75rem", fontWeight: 700, color: "#F5F5F0" }}>
                {s.value}
              </span>
              <span style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#888888" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Keyframe injected inline */}
      <style>{`
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
