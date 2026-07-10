"use client";

import { useEffect, useState } from "react";

interface Props { settings: Record<string, string>; }

export default function HeroSection({ settings }: Props) {
  const description = settings.hero_description || "Acıbadem'de premium antrenman deneyimi. Hedeflerine ulaşmak için buradayız.";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0d1220 0%, #0b0f17 60%, #101828 100%)" }}>

      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(60,200,200,0.07) 0%, transparent 70%)" }} />

      {/* İnce grid */}
      <div className="absolute inset-0 pointer-events-none hero-grid" style={{ opacity: 0.35 }} />

      {/* İçerik */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24 pb-16">

        {/* Etiket */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "0.75rem",
          marginBottom: "3rem",
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.8s 0.1s ease",
        }}>
          <span style={{ width: "2rem", height: "1px", background: "#3CC8C8", display: "block" }} />
          <span style={{ fontSize: "0.6rem", fontWeight: 800, letterSpacing: "0.35em", textTransform: "uppercase", color: "#3CC8C8" }}>
            Acıbadem · İstanbul
          </span>
          <span style={{ width: "2rem", height: "1px", background: "#3CC8C8", display: "block" }} />
        </div>

        {/* AXIS */}
        <h1 className="font-black leading-none tracking-tight select-none" style={{ fontSize: "clamp(6rem, 24vw, 18rem)" }}>
          {["A", "X", "I", "S"].map((char, i) => (
            <span key={i} style={{
              display: "inline-block",
              color: char === "X" ? "#3CC8C8" : "#ffffff",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(60px)",
              transition: `opacity 0.9s ${0.15 + i * 0.07}s cubic-bezier(0.16,1,0.3,1), transform 0.9s ${0.15 + i * 0.07}s cubic-bezier(0.16,1,0.3,1)`,
            }}>{char}</span>
          ))}
        </h1>

        {/* Alt başlık */}
        <p style={{
          fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.5em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.35)",
          marginTop: "1.25rem", marginBottom: "2.5rem",
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.8s 0.6s ease",
        }}>
          Training Studio
        </p>

        {/* Açıklama */}
        <p style={{
          maxWidth: "440px", margin: "0 auto 2.5rem",
          fontSize: "1rem", lineHeight: 1.8,
          color: "rgba(255,255,255,0.55)",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.8s 0.75s ease, transform 0.8s 0.75s cubic-bezier(0.16,1,0.3,1)",
        }}>
          {description}
        </p>

        {/* CTA */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "1rem", flexWrap: "wrap",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.8s 0.9s ease, transform 0.8s 0.9s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <a href="/#memberships" className="btn-primary">Üyelik Planları</a>
          <a href="/#contact" className="btn-outline">İletişime Geç</a>
        </div>

        {/* Scroll göstergesi */}
        <div style={{
          marginTop: "5rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
          opacity: mounted ? 0.4 : 0,
          transition: "opacity 0.8s 1.2s ease",
        }}>
          <span style={{ fontSize: "0.55rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#fff" }}>Keşfet</span>
          <div style={{ width: "1px", height: "48px", overflow: "hidden", background: "rgba(255,255,255,0.1)" }}>
            <div style={{ width: "1px", height: "100%", background: "#3CC8C8", animation: "scrollLine 2s ease-in-out infinite" }} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
}
