"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IconDocument } from "@/components/Icons";

interface BlogPost { id: string; slug: string; title: string; excerpt: string; authorName: string; date: string; category: string; readTime: string; }

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeCategory, setActiveCategory] = useState("Tümü");

  useEffect(() => { fetch("/api/blog").then((r) => r.json()).then(setPosts); }, []);

  const categories = ["Tümü", ...Array.from(new Set(posts.map((p) => p.category)))];
  const filtered = activeCategory === "Tümü" ? posts : posts.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        <div className="pt-32 pb-20 px-6 text-center relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.05) 0%, transparent 70%)" }} />
          <span className="section-label block mb-4 relative">İçerik</span>
          <h1 className="font-black relative" style={{ fontSize: "clamp(3rem, 10vw, 8rem)", color: "#fff", lineHeight: 0.9 }}>
            BL<span style={{ color: "#3CC8C8" }}>O</span>G
          </h1>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-32">
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200"
                style={activeCategory === cat
                  ? { background: "#3CC8C8", color: "#000" }
                  : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.06)" }}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`}
                className="group rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1"
                style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(60,200,200,0.2)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)"; }}>
                <div className="h-44 flex items-center justify-center relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)" }}>
                  <span style={{ color: "rgba(255,255,255,0.1)" }}><IconDocument size={56} /></span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(135deg, rgba(60,200,200,0.05) 0%, transparent 100%)" }} />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                      style={{ background: "rgba(60,200,200,0.1)", color: "#3CC8C8" }}>{p.category}</span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>{p.readTime}</span>
                  </div>
                  <h2 className="font-bold text-sm leading-snug mb-2 text-white group-hover:text-[#3CC8C8] transition-colors line-clamp-2">{p.title}</h2>
                  <p className="text-xs line-clamp-2 mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>{p.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs pt-4" style={{ color: "rgba(255,255,255,0.2)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                    <span className="font-medium" style={{ color: "rgba(255,255,255,0.4)" }}>{p.authorName}</span>
                    <span>·</span><span>{p.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
