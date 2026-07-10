import Link from "next/link";
import { LogoMark } from "./Logo";

const links = {
  "Site": [
    { href: "/#services", label: "Hizmetler" },
    { href: "/#memberships", label: "Üyelik" },
    { href: "/#about", label: "Hakkımızda" },
    { href: "/#contact", label: "İletişim" },
  ],
  "İçerik": [
    { href: "/blog", label: "Blog" },
    { href: "/haberler", label: "Haberler" },
    { href: "/vlog", label: "Vlog" },
    { href: "/trainers", label: "Antrenörler" },
  ],
  "Hesap": [
    { href: "/register", label: "Üye Ol" },
    { href: "/login", label: "Giriş Yap" },
    { href: "/dashboard", label: "Dashboard" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: "#080c14", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      {/* Marquee */}
      <div className="overflow-hidden py-5 relative" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="marquee-inner flex gap-10 whitespace-nowrap" style={{ width: "max-content" }}>
          {Array(12).fill(null).map((_, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span className="text-[11px] font-black tracking-[0.35em] uppercase" style={{ color: "rgba(255,255,255,0.07)" }}>
                AXIS TRAINING STUDIO
              </span>
              <span style={{ color: "#3CC8C8", fontSize: "6px" }}>◆</span>
              <span className="text-[11px] font-black tracking-[0.35em] uppercase" style={{ color: "rgba(255,255,255,0.07)" }}>
                ACIBADEM
              </span>
              <span style={{ color: "#3CC8C8", fontSize: "6px" }}>◆</span>
              <span className="text-[11px] font-black tracking-[0.35em] uppercase" style={{ color: "rgba(255,255,255,0.07)" }}>
                KİŞİSEL ANTRENMAN
              </span>
              <span style={{ color: "#3CC8C8", fontSize: "6px" }}>◆</span>
              <span className="text-[11px] font-black tracking-[0.35em] uppercase" style={{ color: "rgba(255,255,255,0.07)" }}>
                WELLNESS
              </span>
              <span style={{ color: "#3CC8C8", fontSize: "6px" }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <LogoMark size={24} />
              <span className="font-black tracking-[0.15em] text-white">A<span style={{ color: "#3CC8C8" }}>X</span>IS</span>
            </Link>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
              Acıbadem&apos;de premium antrenman deneyimi. 2019&apos;dan beri.
            </p>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-[10px] font-bold tracking-widest uppercase mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>{group}</p>
              <ul className="space-y-2.5">
                {items.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}
                      className="text-xs transition-colors hover:text-white"
                      style={{ color: "rgba(255,255,255,0.65)" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
          <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>
            © {new Date().getFullYear()} Axis Training Studio. Tüm hakları saklıdır.
          </p>
          <a href={`https://www.instagram.com/axistrainingstudioacibadem/`}
            target="_blank" rel="noopener noreferrer"
            className="text-[11px] transition-colors hover:text-[#3CC8C8]"
            style={{ color: "rgba(255,255,255,0.3)" }}>
            @axistrainingstudioacibadem
          </a>
        </div>
      </div>
    </footer>
  );
}
