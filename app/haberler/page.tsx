"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IconNewspaper } from "@/components/Icons";

interface News { id: string; slug: string; title: string; excerpt: string; image: string | null }

export default function HaberlerPage() {
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => { fetch("/api/news").then((r) => r.json()).then(setNews); }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        <div className="pt-32 pb-20 px-6 text-center relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.05) 0%, transparent 70%)" }} />
          <span className="section-label block mb-4 relative">Bizden Haberler</span>
          <h1 className="font-black relative" style={{ fontSize: "clamp(3rem, 10vw, 8rem)", color: "#fff", lineHeight: 0.9 }}>
            HABE<span style={{ color: "#3CC8C8" }}>R</span>LER
          </h1>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {news.map((n) => (
              <Link key={n.slug} href={`/haberler/${n.slug}`}
                className="group rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1"
                style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(60,200,200,0.2)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)"; }}>
                <div className="h-44 flex items-center justify-center relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)" }}>
                  {n.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={n.image} alt={n.title} className="w-full h-full object-cover" />
                  ) : (
                    <span style={{ color: "rgba(255,255,255,0.1)" }}><IconNewspaper size={56} /></span>
                  )}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(135deg, rgba(60,200,200,0.05) 0%, transparent 100%)" }} />
                </div>
                <div className="p-6">
                  <h2 className="font-bold text-sm leading-snug mb-2 text-white group-hover:text-[#3CC8C8] transition-colors line-clamp-2">{n.title}</h2>
                  <p className="text-xs line-clamp-2" style={{ color: "rgba(255,255,255,0.35)" }}>{n.excerpt}</p>
                </div>
              </Link>
            ))}
            {news.length === 0 && (
              <p className="col-span-full text-center py-16 text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>Henüz haber yok.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
