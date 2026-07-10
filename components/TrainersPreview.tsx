"use client";

import Link from "next/link";
import { useState } from "react";
import { IconUser } from "./Icons";

interface Trainer { id: string; slug: string; name: string; title: string; shortBio: string; experience: string; }

export default function TrainersPreview({ trainers }: { trainers: Trainer[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="trainers" className="py-32 px-6" style={{ background: "#0b0f17" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="reveal">
            <span className="section-label block mb-4">Ekibimiz</span>
            <h2 className="font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
              Uzman<br />
              <span style={{ color: "#3CC8C8" }}>Antrenörler</span>
            </h2>
          </div>
          <Link href="/trainers" className="reveal delay-200 btn-outline self-start md:self-end">
            Tüm Ekibi Gör →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trainers.map((t, i) => {
            const isHov = hovered === i;
            return (
              <Link key={t.slug} href={`/trainers/${t.slug}`}
                className={`reveal delay-${i * 100} relative overflow-hidden rounded-xl block`}
                style={{
                  background: "#131929",
                  border: isHov ? "1px solid rgba(60,200,200,0.25)" : "1px solid rgba(255,255,255,0.04)",
                  transition: "border-color 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease",
                  transform: isHov ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
                  boxShadow: isHov ? "0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(60,200,200,0.1)" : "none",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}>

                {/* Photo area */}
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <div className="w-full h-full flex items-end justify-center pb-8"
                    style={{
                      background: isHov
                        ? "linear-gradient(to bottom, #1f1f1f, #111)"
                        : "linear-gradient(to bottom, #1a1a1a, #0d0d0d)",
                      transition: "background 0.4s ease",
                    }}>
                    <span style={{
                      color: "#fff",
                      opacity: isHov ? 0.3 : 0.15,
                      transition: "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                      transform: isHov ? "scale(1.05) translateY(-8px)" : "scale(1) translateY(0)",
                      display: "block",
                    }}><IconUser size={72} /></span>
                  </div>

                  {/* Hover overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(60,200,200,0.12) 0%, transparent 60%)",
                    opacity: isHov ? 1 : 0,
                    transition: "opacity 0.4s ease",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{
                      color: "#3CC8C8", fontWeight: 700, fontSize: "0.8rem",
                      letterSpacing: "0.2em", textTransform: "uppercase",
                      opacity: isHov ? 1 : 0,
                      transform: isHov ? "translateY(0)" : "translateY(8px)",
                      transition: "opacity 0.3s 0.1s ease, transform 0.3s 0.1s ease",
                    }}>
                      Profil →
                    </span>
                  </div>

                  {/* Experience badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs font-bold tracking-wider px-2 py-1 rounded"
                      style={{
                        background: isHov ? "rgba(60,200,200,0.25)" : "rgba(60,200,200,0.12)",
                        color: "#3CC8C8",
                        border: "1px solid rgba(60,200,200,0.3)",
                        transition: "background 0.3s ease",
                      }}>{t.experience}</span>
                  </div>

                  {/* Shimmer line on bottom */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0,
                    width: "100%", height: "1px",
                    background: "linear-gradient(90deg, transparent, #3CC8C8, transparent)",
                    opacity: isHov ? 1 : 0,
                    transition: "opacity 0.4s ease",
                  }} />
                </div>

                {/* Info */}
                <div className="p-5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <h3 className="font-black text-base mb-0.5"
                    style={{
                      color: isHov ? "#3CC8C8" : "#fff",
                      transition: "color 0.3s ease",
                    }}>{t.name}</h3>
                  <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#3CC8C8", opacity: 0.65 }}>{t.title}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
