"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section style={{ backgroundColor: "#0A0A0A", padding: "96px 24px" }}>
      <div style={{ maxWidth: "540px", margin: "0 auto", textAlign: "center" }}>

        <p style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#C9A84C",
          marginBottom: "16px",
        }}>
          Stay in the Game
        </p>

        <h2 style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
          fontWeight: 700,
          color: "#F5F5F0",
          lineHeight: 1.15,
          marginBottom: "16px",
        }}>
          First Access to New Drops
        </h2>

        <p style={{
          fontSize: "14px",
          color: "#888888",
          lineHeight: 1.6,
          marginBottom: "36px",
        }}>
          Limited editions, exclusive discounts, and early access — delivered to your inbox.
        </p>

        {submitted ? (
          <div style={{
            border: "1px solid rgba(201,168,76,0.4)",
            backgroundColor: "rgba(201,168,76,0.05)",
            padding: "20px 32px",
          }}>
            <p style={{ fontSize: "14px", fontWeight: 500, color: "#C9A84C" }}>
              You&apos;re in. Welcome to KitKing.
            </p>
          </div>
        ) : (
          <>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                aria-label="Email address"
                style={{
                  flex: "1 1 200px",
                  minWidth: "0",
                  backgroundColor: "#141414",
                  border: "1px solid #222222",
                  color: "#F5F5F0",
                  padding: "12px 16px",
                  fontSize: "13px",
                  outline: "none",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#222222")}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#0A0A0A",
                  padding: "12px 28px",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background-color 200ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A07830")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
              >
                Subscribe
              </button>
            </form>
            <p style={{ fontSize: "11px", color: "#888888", marginTop: "12px" }}>
              No spam. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
