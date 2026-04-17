"use client";

import Image from "next/image";
import { Camera } from "lucide-react";

const mockPosts = [
  { id: "1", src: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&q=80", alt: "Fan wearing Arsenal jersey" },
  { id: "2", src: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&q=80", alt: "Real Madrid kit" },
  { id: "3", src: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80", alt: "Football jersey collection" },
  { id: "4", src: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=400&q=80", alt: "England kit match day" },
  { id: "5", src: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=400&q=80", alt: "Barcelona jersey close up" },
  { id: "6", src: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80", alt: "PSG kit lifestyle" },
];

export default function InstagramFeed() {
  return (
    <section style={{ backgroundColor: "#141414", padding: "80px 0" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>

        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "40px" }}>
          <Camera size={18} color="#C9A84C" />
          <p style={{
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#C9A84C",
          }}>
            @kitkingofficial
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "8px",
        }}>
          {mockPosts.map((post) => (
            <a
              key={post.id}
              href="#"
              aria-label={post.alt}
              style={{
                display: "block",
                position: "relative",
                aspectRatio: "1",
                overflow: "hidden",
                backgroundColor: "#222222",
              }}
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                style={{ objectFit: "cover", transition: "transform 500ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
