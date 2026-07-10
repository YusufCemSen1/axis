"use client";

import { useState } from "react";
import { IconDumbbell, IconLotus, IconGlove, IconPulse, IconLeaf, IconTrophy } from "./Icons";

const services = [
  {
    num: "01", Icon: IconDumbbell, title: "Fitness & Fonksiyonel Antrenman",
    desc: "Günlük yaşam hareketlerini güçlendiren çok eklemli, bütünsel antrenmanlar.",
    tags: ["Fitness", "Functional Training"],
  },
  {
    num: "02", Icon: IconLotus, title: "Pilates & Yoga",
    desc: "Postür, esneklik ve zihin-beden dengesi için mat pilates ve yoga seansları.",
    tags: ["Pilates", "Yoga"],
  },
  {
    num: "03", Icon: IconGlove, title: "Boks & Kickboks",
    desc: "Kondisyon, refleks ve özgüven kazandıran yüksek tempolu ring antrenmanları.",
    tags: ["Boxing", "Kickboxing"],
  },
  {
    num: "04", Icon: IconPulse, title: "Fizyoterapi & Recovery",
    desc: "Yaralanma sonrası iyileşme ve toparlanma süreçlerinde uzman destek.",
    tags: ["Physiotherapy", "Recovery"],
  },
  {
    num: "05", Icon: IconLeaf, title: "Spor Beslenmesi",
    desc: "Antrenmanını destekleyen, sürdürülebilir ve kişiye özel beslenme planlaması.",
    tags: ["Sports Nutrition"],
  },
  {
    num: "06", Icon: IconTrophy, title: "Kişisel Antrenman & Performans",
    desc: "Bire bir koçluk ile hedefe özel program ve sürekli progres takibi.",
    tags: ["PT", "Athletic Performance"],
  },
];

export default function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="py-32 px-6" style={{ background: "#0b0f17" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="reveal">
            <span className="section-label block mb-4">Hizmetlerimiz</span>
            <h2 className="font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
              Her Hedef İçin<br />
              <span style={{ color: "#3CC8C8" }}>Doğru Program</span>
            </h2>
          </div>
          <p className="reveal delay-200 max-w-xs text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
            Bilimsel temelli antrenman metodolojisi ile her seviyeye uygun programlar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => {
            const isHov = hovered === i;
            const Icon = s.Icon;
            return (
              <div key={s.num}
                className={`reveal delay-${Math.min(i * 100, 400)} relative p-8 cursor-default overflow-hidden rounded-xl`}
                style={{
                  background: "#131929",
                  border: isHov ? "1px solid rgba(60,200,200,0.25)" : "1px solid rgba(255,255,255,0.06)",
                  transition: "border-color 0.4s ease",
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}>

                {/* Hover bg gradient */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(135deg, rgba(60,200,200,0.06) 0%, transparent 70%)",
                  opacity: isHov ? 1 : 0,
                  transition: "opacity 0.4s ease",
                  pointerEvents: "none",
                }} />

                {/* Bottom border line */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0,
                  width: "100%", height: "2px",
                  background: "linear-gradient(90deg, #3CC8C8, rgba(60,200,200,0.2))",
                  transform: isHov ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                }} />

                {/* Top-left corner */}
                <div style={{
                  position: "absolute", top: 0, left: 0,
                  width: "2rem", height: "2rem",
                  borderTop: "1px solid rgba(60,200,200,0.5)",
                  borderLeft: "1px solid rgba(60,200,200,0.5)",
                  opacity: isHov ? 1 : 0,
                  transition: "opacity 0.3s ease",
                }} />

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    {/* Icon with animated scale */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{
                        background: isHov ? "rgba(60,200,200,0.15)" : "rgba(60,200,200,0.08)",
                        color: "#3CC8C8",
                        transform: isHov ? "scale(1.08) rotate(-3deg)" : "scale(1) rotate(0deg)",
                        transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s ease",
                      }}>
                      <Icon size={22} />
                    </div>
                    <span className="font-black text-xs tracking-widest"
                      style={{
                        color: isHov ? "rgba(60,200,200,0.5)" : "rgba(255,255,255,0.08)",
                        transition: "color 0.3s ease",
                      }}>
                      {s.num}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg mb-3"
                    style={{
                      color: isHov ? "#3CC8C8" : "#fff",
                      transition: "color 0.3s ease",
                      transform: isHov ? "translateX(4px)" : "translateX(0)",
                    }}>
                    {s.title}
                  </h3>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.6)" }}>{s.desc}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map((tag, ti) => (
                      <span key={tag} className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-sm uppercase"
                        style={{
                          background: isHov ? "rgba(60,200,200,0.15)" : "rgba(60,200,200,0.07)",
                          color: "#3CC8C8",
                          border: "1px solid rgba(60,200,200,0.2)",
                          transition: `background 0.3s ${ti * 40}ms ease`,
                        }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
