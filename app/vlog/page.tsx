"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Vlog { id: string; title: string; description: string; youtubeId: string; date: string; duration: string; category: string; }

export default function VlogPage() {
  const [vlogs, setVlogs] = useState<Vlog[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState("");
  const [category, setCategory] = useState("Tümü");

  useEffect(() => { fetch("/api/vlogs").then((r) => r.json()).then(setVlogs); }, []);

  const categories = ["Tümü", ...Array.from(new Set(vlogs.map((v) => v.category)))];
  const filtered = category === "Tümü" ? vlogs : vlogs.filter((v) => v.category === category);

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        {/* Hero */}
        <div className="pt-32 pb-20 px-6 text-center relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.05) 0%, transparent 70%)" }} />
          <span className="section-label block mb-4 relative">Video İçerik</span>
          <h1 className="font-black relative" style={{ fontSize: "clamp(3rem, 10vw, 8rem)", color: "#fff", lineHeight: 0.9 }}>
            VL<span style={{ color: "#3CC8C8" }}>O</span>G
          </h1>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-32">
          {/* Active video */}
          {active && (
            <div className="mb-12 rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(60,200,200,0.2)", boxShadow: "0 0 60px rgba(60,200,200,0.08)" }}>
              <div className="relative" style={{ paddingBottom: "56.25%" }}>
                <iframe src={`https://www.youtube.com/embed/${active}?autoplay=1`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen title={activeTitle} />
              </div>
              <div className="px-6 py-4 flex items-center justify-between" style={{ background: "#111" }}>
                <p className="font-bold text-sm text-white">{activeTitle}</p>
                <button onClick={() => setActive(null)}
                  className="text-xs font-bold tracking-widest uppercase transition-colors hover:text-white"
                  style={{ color: "rgba(255,255,255,0.4)" }}>
                  Kapat ✕
                </button>
              </div>
            </div>
          )}

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}
                className="px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200"
                style={category === cat
                  ? { background: "#3CC8C8", color: "#000" }
                  : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((vlog) => (
              <button key={vlog.id} onClick={() => { setActive(vlog.youtubeId); setActiveTitle(vlog.title); }}
                className="text-left rounded-2xl overflow-hidden group transition-all duration-500 hover:-translate-y-1"
                style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(60,200,200,0.2)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)"; }}>
                <div className="relative overflow-hidden">
                  <img src={`https://img.youtube.com/vi/${vlog.youtubeId}/hqdefault.jpg`} alt={vlog.title}
                    className="w-full transition-transform duration-700 group-hover:scale-105"
                    style={{ aspectRatio: "16/9", objectFit: "cover", filter: "brightness(0.7) saturate(0.8)" }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "rgba(0,0,0,0.4)" }}>
                    <div className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: "#3CC8C8", boxShadow: "0 0 30px rgba(60,200,200,0.5)" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#000"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded"
                    style={{ background: "rgba(0,0,0,0.85)", color: "#fff" }}>{vlog.duration}</div>
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{ background: "rgba(60,200,200,0.2)", color: "#3CC8C8", backdropFilter: "blur(8px)" }}>
                      {vlog.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-sm text-white mb-1 line-clamp-2 group-hover:text-[#3CC8C8] transition-colors">{vlog.title}</h3>
                  <p className="text-xs line-clamp-1" style={{ color: "rgba(255,255,255,0.3)" }}>{vlog.description}</p>
                  <p className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.2)" }}>{vlog.date}</p>
                </div>
              </button>
            ))}
            {vlogs.length === 0 && (
              <div className="col-span-3 text-center py-20" style={{ color: "rgba(255,255,255,0.2)" }}>Yükleniyor...</div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
