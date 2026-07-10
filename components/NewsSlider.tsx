"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { IconNewspaper } from "./Icons";

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
}

export default function NewsSlider({ news }: { news: NewsItem[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (news.length === 0) return null;

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + news.length) % news.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 50) go(-1);
    else if (delta < -50) go(1);
    touchStartX.current = null;
  };

  const item = news[index];

  return (
    <section id="news" className="py-32 px-6" style={{ background: "#0e1320" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="section-label block mb-4">Bizden Haberler</span>
            <h2 className="font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
              Stüdyodan<br />
              <span style={{ color: "#3CC8C8" }}>Son Gelişmeler</span>
            </h2>
          </div>
          <Link href="/haberler" className="reveal delay-200 btn-outline self-start md:self-end">
            Tüm Haberler →
          </Link>
        </div>

        <div
          className="reveal relative rounded-2xl overflow-hidden"
          style={{ background: "#131929", border: "1px solid rgba(255,255,255,0.06)" }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="grid md:grid-cols-5">
            <div className="md:col-span-2 relative" style={{ aspectRatio: "4/3", background: "linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)" }}>
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center" style={{ color: "rgba(255,255,255,0.1)" }}>
                  <IconNewspaper size={72} />
                </div>
              )}
            </div>
            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="font-black text-2xl md:text-3xl text-white leading-tight mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
                {item.excerpt}
              </p>
              <Link href={`/haberler/${item.slug}`} className="text-sm font-bold self-start" style={{ color: "#3CC8C8" }}>
                Devamını Oku →
              </Link>
            </div>
          </div>

          {news.length > 1 && (
            <>
              <button
                onClick={() => go(-1)}
                aria-label="Önceki haber"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
                style={{ background: "rgba(0,0,0,0.4)" }}
              >
                ‹
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Sonraki haber"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
                style={{ background: "rgba(0,0,0,0.4)" }}
              >
                ›
              </button>
            </>
          )}
        </div>

        {news.length > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            {news.map((n, i) => (
              <button
                key={n.id}
                onClick={() => setIndex(i)}
                aria-label={`${i + 1}. habere git`}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? "24px" : "8px",
                  background: i === index ? "#3CC8C8" : "rgba(255,255,255,0.15)",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
