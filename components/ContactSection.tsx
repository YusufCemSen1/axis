import { IconPin, IconPhone, IconMail, IconClock } from "./Icons";

interface Props { settings: Record<string, string>; }

export default function ContactSection({ settings }: Props) {
  const items = [
    { Icon: IconPin, label: "Adres", value: settings.contact_address || "Acıbadem, Üsküdar / İstanbul", link: null },
    { Icon: IconPhone, label: "Telefon", value: settings.contact_phone, link: `tel:${settings.contact_phone}` },
    { Icon: IconMail, label: "E-posta", value: settings.contact_email, link: `mailto:${settings.contact_email}` },
    { Icon: IconClock, label: "Saatler", value: `${settings.contact_hours_weekday || "Pzt–Cmt: 07:00–21:00"}\n${settings.contact_hours_weekend || "Paz: 09:00–18:00"}`, link: null },
  ].filter(i => i.value?.trim());

  return (
    <section id="contact" className="py-32 px-6 relative" style={{ background: "#0e1320" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div className="reveal-left">
            <span className="section-label block mb-6">İletişim</span>
            <h2 className="font-black leading-tight mb-8" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "#fff" }}>
              Seninle<br />
              <span style={{ color: "#3CC8C8" }}>Tanışalım</span>
            </h2>
            <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.6)" }}>
              Üyelik, antrenman programları veya herhangi bir konuda bize ulaşın. Ekibimiz en kısa sürede yanıt verecektir.
            </p>

            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{ background: "rgba(60,200,200,0.1)", border: "1px solid rgba(60,200,200,0.2)", color: "#3CC8C8" }}>
                    <item.Icon size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>{item.label}</p>
                    {item.link ? (
                      <a href={item.link} target={item.link.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer" className="text-sm text-white hover:text-[#3CC8C8] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm text-white whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10 pt-10" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
              <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>Takip Et</p>
              <a href={`https://www.instagram.com/${settings.instagram_handle || "axistrainingstudioacibadem"}/`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#3CC8C8]"
                style={{ color: "rgba(255,255,255,0.5)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
                </svg>
                @{settings.instagram_handle || "axistrainingstudioacibadem"}
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="reveal-right">
            <div className="rounded-2xl overflow-hidden relative" style={{ height: "420px", border: "1px solid rgba(255,255,255,0.05)" }}>
              {/* Corner accents */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 z-10" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 z-10" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 z-10" style={{ borderColor: "#3CC8C8" }} />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 z-10" style={{ borderColor: "#3CC8C8" }} />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.7!2d29.041!3d41.013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAwJzQ2LjgiTiAyOcKwMDInMjcuNiJF!5e0!3m2!1str!2str!4v1"
                width="100%" height="100%"
                style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.8)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Axis Training Studio Acıbadem" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
