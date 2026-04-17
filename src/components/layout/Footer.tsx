"use client";

import Link from "next/link";
import { Camera, MessageCircle, Globe } from "lucide-react";

export default function Footer() {
  const shopLinks = [
    { href: "/shop", label: "All Jerseys" },
    { href: "/shop?category=Premier+League", label: "Premier League" },
    { href: "/shop?category=La+Liga", label: "La Liga" },
    { href: "/shop?category=International", label: "International" },
  ];

  const helpLinks = ["Size Guide", "Shipping & Returns", "Track Your Order", "Contact Us", "FAQ"];
  const legalLinks = ["Privacy Policy", "Terms of Service", "Cookie Policy"];

  const linkStyle = {
    fontSize: "13px",
    color: "var(--color-muted)",
    textDecoration: "none",
    transition: "color 200ms ease",
    display: "block",
  };

  const headingStyle = {
    fontSize: "10px",
    fontWeight: 700 as const,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    color: "var(--color-white)",
    marginBottom: "16px",
  };

  return (
    <footer style={{ backgroundColor: "#141414", borderTop: "1px solid #222222" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "64px 24px" }}>

        {/* Top grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "48px",
          marginBottom: "48px",
        }}>

          {/* Brand */}
          <div>
            <p style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "22px",
              fontWeight: 700,
              color: "var(--color-white)",
              marginBottom: "12px",
            }}>
              KitKing
            </p>
            <p style={{ fontSize: "13px", color: "var(--color-muted)", lineHeight: 1.6, marginBottom: "20px" }}>
              The premium destination for official and custom football jerseys.
              Premier League, La Liga, and International.
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {[{ Icon: Camera, label: "Instagram" }, { Icon: MessageCircle, label: "Twitter" }, { Icon: Globe, label: "Facebook" }].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: "32px",
                    height: "32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #222222",
                    color: "var(--color-muted)",
                    textDecoration: "none",
                    transition: "all 200ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-gold)";
                    e.currentTarget.style.color = "var(--color-gold)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#222222";
                    e.currentTarget.style.color = "var(--color-muted)";
                  }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p style={headingStyle}>Shop</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {shopLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-white)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Help */}
          <div>
            <p style={headingStyle}>Help</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {helpLinks.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-white)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p style={headingStyle}>Legal</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {legalLinks.map((item) => (
                <a
                  key={item}
                  href="#"
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-white)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid #222222",
          paddingTop: "24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}>
          <p style={{ fontSize: "12px", color: "var(--color-muted)" }}>
            © {new Date().getFullYear()} KitKing. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            {["Visa", "Mastercard", "PayPal", "Klarna"].map((method) => (
              <span
                key={method}
                style={{
                  padding: "3px 8px",
                  fontSize: "10px",
                  fontWeight: 500,
                  border: "1px solid #222222",
                  color: "var(--color-muted)",
                  borderRadius: "2px",
                }}
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
