"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { LogoMark } from "./Logo";

const navLinks = [
  { href: "/#about", label: "Hakkımızda" },
  { href: "/#services", label: "Hizmetler" },
  { href: "/trainers", label: "Antrenörler" },
  { href: "/haberler", label: "Haberler" },
  { href: "/blog", label: "Blog" },
  { href: "/#testimonials", label: "Yorumlar" },
  { href: "/#contact", label: "İletişim" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { data: session } = useSession();
  const isAdmin = (session?.user as { role?: string })?.role === "ADMIN";

  useEffect(() => { const t = setTimeout(() => setMounted(true), 200); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 w-full z-50 transition-all duration-500"
        style={scrolled
          ? { background: "rgba(8,8,8,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }
          : { background: "transparent" }
        }
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0.5 group">
            <LogoMark size={28} className="mr-3 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="text-lg font-black tracking-[0.15em] text-white">
              A<span style={{ color: "#3CC8C8" }}>X</span>IS
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <li key={link.href} style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(-10px)",
                transition: `opacity 0.6s ${0.1 + i * 0.07}s ease, transform 0.6s ${0.1 + i * 0.07}s cubic-bezier(0.16,1,0.3,1)`,
              }}>
                <a href={link.href}
                  className="text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-200 relative group"
                  style={{ color: "rgba(255,255,255,0.55)" }}>
                  <span className="group-hover:text-white transition-colors">{link.label}</span>
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#3CC8C8] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {session ? (
              <>
                {isAdmin && (
                  <Link href="/admin"
                    className="text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-md transition-all duration-200"
                    style={{ background: "rgba(60,200,200,0.15)", color: "#3CC8C8", border: "1px solid rgba(60,200,200,0.3)" }}>
                    Admin ⚙
                  </Link>
                )}
                <Link href="/dashboard"
                  className="text-xs font-semibold tracking-wider text-white/70 hover:text-white transition-colors">
                  {session.user?.name?.split(" ")[0]}
                </Link>
                <button onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-xs text-white/30 hover:text-white/60 transition-colors tracking-wider">
                  Çıkış
                </button>
              </>
            ) : (
              <>
                <Link href="/login"
                  className="text-xs font-semibold tracking-wider text-white/50 hover:text-white transition-colors">
                  Giriş
                </Link>
                <Link href="/register" className="btn-primary text-xs !py-2.5 !px-5">
                  Üye Ol
                </Link>
              </>
            )}
          </div>

          {/* Mobile burger */}
          <button onClick={() => setOpen(!open)}
            className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 group">
            <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-5 rotate-45 translate-y-2.5" : "w-5"}`} />
            <span className={`block h-px bg-white transition-all duration-300 ${open ? "opacity-0 w-0" : "w-3.5 self-end"}`} />
            <span className={`block h-px bg-white transition-all duration-300 ${open ? "w-5 -rotate-45 -translate-y-2.5" : "w-5"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 transition-all duration-500 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        style={{ background: "rgba(8,8,8,0.97)", backdropFilter: "blur(20px)" }}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <a key={link.href} href={link.href}
              onClick={() => setOpen(false)}
              className="text-3xl font-black tracking-widest text-white/80 hover:text-white hover:text-[#3CC8C8] transition-all uppercase"
              style={{ transitionDelay: `${i * 50}ms` }}>
              {link.label}
            </a>
          ))}
          <div className="flex gap-4 mt-4">
            {session ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="btn-primary">Dashboard</Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setOpen(false)} className="btn-outline">Giriş</Link>
                <Link href="/register" onClick={() => setOpen(false)} className="btn-primary">Üye Ol</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
