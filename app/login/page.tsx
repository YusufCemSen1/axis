"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) { setError("E-posta veya şifre hatalı."); setLoading(false); }
    else router.push("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative hero-grid" style={{ background: "#080808" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(60,200,200,0.04) 0%, transparent 70%)" }} />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="rounded-2xl p-8" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="text-center mb-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <svg width="24" height="24" viewBox="0 0 200 200" fill="none">
                <line x1="30" y1="20" x2="170" y2="160" stroke="#787878" strokeWidth="20" strokeLinecap="round"/>
                <line x1="170" y1="20" x2="30" y2="160" stroke="#787878" strokeWidth="20" strokeLinecap="round"/>
                <line x1="44" y1="20" x2="170" y2="146" stroke="#3CC8C8" strokeWidth="5" strokeLinecap="round"/>
                <line x1="156" y1="20" x2="20" y2="146" stroke="#3CC8C8" strokeWidth="5" strokeLinecap="round"/>
              </svg>
              <span className="font-black tracking-[0.15em] text-white text-lg">A<span style={{ color: "#3CC8C8" }}>X</span>IS</span>
            </Link>
            <h1 className="font-black text-2xl text-white mb-1">Hoş Geldin</h1>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Hesabına giriş yap</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "E-posta", type: "email", value: email, onChange: setEmail },
              { label: "Şifre", type: "password", value: password, onChange: setPassword },
            ].map(({ label, type, value, onChange }) => (
              <div key={label}>
                <label className="block text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</label>
                <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required
                  className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(60,200,200,0.4)"; }}
                  onBlur={(e) => { (e.target as HTMLInputElement).style.borderColor = "rgba(255,255,255,0.08)"; }} />
              </div>
            ))}

            {error && (
              <p className="text-xs py-3 px-4 rounded-lg" style={{ color: "#ff6b6b", background: "rgba(255,107,107,0.08)", border: "1px solid rgba(255,107,107,0.15)" }}>
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 disabled:opacity-50">
              {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
            </button>
          </form>

          <p className="text-center text-xs mt-6" style={{ color: "rgba(255,255,255,0.25)" }}>
            Hesabın yok mu?{" "}
            <Link href="/register" className="font-bold transition-colors hover:text-white" style={{ color: "#3CC8C8" }}>
              Üye Ol
            </Link>
          </p>
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-xs transition-colors hover:text-white" style={{ color: "rgba(255,255,255,0.2)" }}>
            ← Ana Sayfa
          </Link>
        </p>
      </div>
    </div>
  );
}
