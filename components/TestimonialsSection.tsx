interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  rating: number;
  photo: string | null;
}

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-32 px-6" style={{ background: "#0b0f17" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-label block mb-4">Müşteri Yorumları</span>
          <h2 className="reveal font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
            Üyelerimiz<br />
            <span style={{ color: "#3CC8C8" }}>Ne Diyor?</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`reveal delay-${Math.min(i * 100, 400)} p-6 rounded-xl flex flex-col`}
              style={{ background: "#131929", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="mb-4" style={{ color: "#3CC8C8" }}>
                {"★".repeat(t.rating)}
                <span style={{ color: "rgba(255,255,255,0.15)" }}>{"★".repeat(Math.max(0, 5 - t.rating))}</span>
              </div>
              <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "rgba(255,255,255,0.7)" }}>
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm"
                  style={{ background: "rgba(60,200,200,0.15)", color: "#3CC8C8" }}
                >
                  {t.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.photo} alt={t.name} className="w-full h-full object-cover rounded-full" />
                  ) : (
                    t.name.charAt(0)
                  )}
                </div>
                <div>
                  <p className="font-bold text-sm text-white">{t.name}</p>
                  {t.role && (
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.45)" }}>{t.role}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
