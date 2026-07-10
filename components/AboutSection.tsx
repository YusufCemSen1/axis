"use client";

import { useEffect, useRef, useState } from "react";

interface Props { settings: Record<string, string>; }

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const duration = 1800;
        const startTime = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(ease * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function AboutSection({ settings }: Props) {
  const aboutText = settings.about_text || "Acıbadem'in kalbinde konumlanan premium bir fitness ve kişisel antrenman stüdyosudur.";

  const stats = [
    { value: 500, suffix: "+", label: "Mutlu Üye", sub: "Dönüştürülen hayat" },
    { value: parseInt(settings.stat_trainers || "10"), suffix: "+", label: "Uzman Antrenör", sub: "Sertifikalı profesyoneller" },
    { value: parseInt(settings.stat_years || "5"), suffix: "", label: "Yıl Deneyim", sub: "Acıbadem'de" },
    { value: 98, suffix: "%", label: "Memnuniyet", sub: "Üye değerlendirmesi" },
  ];

  return (
    <section id="about" className="py-32 overflow-hidden" style={{ background: "#0e1320", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
          <div className="reveal-left">
            <span className="section-label block mb-6">Hakkımızda</span>
            <h2 className="font-black leading-tight mb-6" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "#fff" }}>
              Sadece Bir Spor Salonu Değil —<br />
              <span style={{ color: "#3CC8C8" }}>Bir Dönüşüm Merkezi</span>
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
              <strong style={{ color: "#3CC8C8" }}>Axis Training Studio</strong>, {aboutText}
            </p>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
              Alanında uzman antrenörlerimiz eşliğinde her yaş ve seviyeye uygun programlar sunuyoruz. Amacımız; sağlıklı, güçlü ve mutlu bireyler yetiştirmek. Sporu bir yaşam biçimine dönüştürmenize yardımcı oluyoruz.
            </p>
            <a href="/#memberships" className="btn-primary inline-block">Üyeliğe Başla</a>
          </div>

          {/* Visual panel */}
          <div className="reveal-right relative">
            <div className="relative rounded-2xl overflow-hidden" style={{ background: "#1c2235", aspectRatio: "4/3" }}>
              {/* Grid overlay */}
              <div className="absolute inset-0 hero-grid opacity-50" />
              {/* X symbol */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="60%" viewBox="0 0 200 200" fill="none">
                  <line x1="20" y1="20" x2="180" y2="180" stroke="#787878" strokeWidth="16" strokeLinecap="round" opacity="0.4"/>
                  <line x1="180" y1="20" x2="20" y2="180" stroke="#787878" strokeWidth="16" strokeLinecap="round" opacity="0.4"/>
                  <line x1="34" y1="20" x2="180" y2="166" stroke="#3CC8C8" strokeWidth="4" strokeLinecap="round" opacity="0.8"/>
                  <line x1="166" y1="20" x2="20" y2="166" stroke="#3CC8C8" strokeWidth="4" strokeLinecap="round" opacity="0.8"/>
                </svg>
              </div>
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: "#3CC8C8" }} />
              {/* Label */}
              <div className="absolute bottom-6 left-6">
                <p className="text-xs font-bold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.5)" }}>EST. 2019</p>
                <p className="font-black text-2xl text-white">Acıbadem</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`reveal delay-${i * 100} p-8 text-center rounded-xl`}
              style={{ background: "#131929", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="font-black mb-2" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "#3CC8C8", lineHeight: 1 }}>
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <p className="font-bold text-sm text-white mb-1">{s.label}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
