"use client";

interface Plan {
  id: string; name: string; price: number; duration: number;
  features: string; color: string; popular: boolean;
}

export default function MembershipsSection({ plans }: { plans: Plan[] }) {
  return (
    <section id="memberships" className="py-32 px-6 relative overflow-hidden" style={{ background: "#0e1320" }}>
      {/* BG glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(60,200,200,0.04) 0%, transparent 70%)", filter: "blur(40px)" }} />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20 reveal">
          <span className="section-label block mb-4">Üyelik</span>
          <h2 className="font-black leading-none mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
            Hedefinize Uygun<br />
            <span style={{ color: "#3CC8C8" }}>Plan Seçin</span>
          </h2>
          <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>
            Tüm planlarda serbest alan, grup dersleri ve vücut analizi dahildir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => {
            const features: string[] = JSON.parse(plan.features);
            return (
              <div key={plan.id}
                className={`reveal delay-${i * 150} relative rounded-2xl overflow-hidden transition-all duration-500 group`}
                style={plan.popular
                  ? { background: "linear-gradient(135deg, #111 0%, #0d1a1a 100%)", border: `1px solid ${plan.color}40`, boxShadow: `0 0 60px ${plan.color}15` }
                  : { background: "#131929", border: "1px solid rgba(255,255,255,0.05)" }
                }>

                {plan.popular && (
                  <div className="absolute top-0 inset-x-0 h-0.5" style={{ background: `linear-gradient(90deg, transparent, ${plan.color}, transparent)` }} />
                )}

                <div className="p-8">
                  {plan.popular && (
                    <span className="inline-block text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full mb-4"
                      style={{ background: `${plan.color}20`, color: plan.color, border: `1px solid ${plan.color}40` }}>
                      En Popüler
                    </span>
                  )}

                  <h3 className="font-black text-2xl text-white mb-1">{plan.name}</h3>
                  <p className="text-xs tracking-wider mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {plan.duration} günlük üyelik
                  </p>

                  <div className="mb-8" />

                  <div className="space-y-3 mb-8">
                    {features.map((f) => (
                      <div key={f} className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: `${plan.color}20` }}>
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1 4L3 6L7 2" stroke={plan.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  <a href="/register"
                    className="block w-full text-center py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300"
                    style={plan.popular
                      ? { background: plan.color, color: "#000" }
                      : { border: `1px solid rgba(255,255,255,0.1)`, color: "rgba(255,255,255,0.6)" }
                    }
                    onMouseEnter={(e) => {
                      if (!plan.popular) {
                        (e.target as HTMLElement).style.borderColor = plan.color;
                        (e.target as HTMLElement).style.color = plan.color;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!plan.popular) {
                        (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                        (e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                      }
                    }}>
                    Başla
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs mt-8" style={{ color: "rgba(255,255,255,0.4)" }}>
          Detaylı bilgi ve fiyat için bizimle iletişime geçin.
        </p>
      </div>
    </section>
  );
}
