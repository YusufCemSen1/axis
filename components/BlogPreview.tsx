"use client";

import Link from "next/link";
import { IconDocument } from "./Icons";

interface Post { id: string; slug: string; title: string; excerpt: string; authorName: string; date: string; category: string; readTime: string; }

export default function BlogPreview({ posts }: { posts: Post[] }) {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="py-32 px-6" style={{ background: "#0b0f17" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="section-label block mb-4">İçerik</span>
            <h2 className="font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
              Uzman<br />
              <span style={{ color: "#3CC8C8" }}>Blog</span>
            </h2>
          </div>
          <Link href="/blog" className="reveal delay-200 btn-outline self-start md:self-end">
            Tüm Yazılar →
          </Link>
        </div>

        {featured && (
          <div className="grid lg:grid-cols-5 gap-4 mb-4">
            {/* Featured */}
            <Link href={`/blog/${featured.slug}`}
              className="reveal lg:col-span-3 group relative rounded-2xl overflow-hidden block"
              style={{ background: "#131929", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <div className="w-full h-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)", color: "rgba(255,255,255,0.1)" }}>
                  <IconDocument size={72} />
                </div>
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)" }} />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded mb-3 inline-block"
                    style={{ background: "rgba(60,200,200,0.2)", color: "#3CC8C8" }}>{featured.category}</span>
                  <h3 className="font-black text-xl text-white leading-tight group-hover:text-[#3CC8C8] transition-colors">{featured.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm mb-4 line-clamp-2" style={{ color: "rgba(255,255,255,0.6)" }}>{featured.excerpt}</p>
                <div className="flex items-center gap-3 text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>
                  <span>{featured.authorName}</span>
                  <span>·</span><span>{featured.date}</span>
                  <span>·</span><span>{featured.readTime}</span>
                </div>
              </div>
            </Link>

            {/* Side posts */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {rest.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}
                  className={`reveal delay-${(i + 1) * 150} group flex gap-4 rounded-xl p-4 transition-all duration-300`}
                  style={{ background: "#131929", border: "1px solid rgba(255,255,255,0.05)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(60,200,200,0.2)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)"; }}>
                  <div className="w-20 h-20 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "#1c2235", color: "rgba(255,255,255,0.25)" }}><IconDocument size={26} /></div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: "#3CC8C8" }}>{p.category}</span>
                    <h3 className="font-bold text-sm text-white mt-0.5 line-clamp-2 group-hover:text-[#3CC8C8] transition-colors">{p.title}</h3>
                    <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.45)" }}>{p.readTime} okuma</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
