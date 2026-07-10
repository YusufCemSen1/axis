"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function set(field: string, value: string) { setForm((f) => ({ ...f, [field]: value })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    const res = await fetch("/api/register", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
    });
    if (!res.ok) { const d = await res.json(); setError(d.error || "Hata"); setLoading(false); return; }
    await signIn("credentials", { email: form.email, password: form.password, redirect: false });
    router.push("/dashboard");
  }

  const fields = [
    { label: "Ad Soyad", field: "name", type: "text" },
    { label: "E-posta", field: "email", type: "email" },
    { label: "Telefon (opsiyonel)", field: "phone", type: "tel" },
    { label: "Şifre", field: "password", type: "password" },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative hero-grid" style={{ background: "#080808" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(60,200,200,0.04) 0%, transparent 70%)" }} />

      <div className="relative w-full max-w-md">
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
            <h1 className="font-black text-2xl text-white mb-1">Üye Ol</h1>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>Axis ailesine katıl</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ label, field, type }) => (
              <div key={field}>
                <label className="block text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>{label}</label>
                <input type={type} value={form[field as keyof typeof form]}
                  onChange={(e) => set(field, e.target.value)} required={field !== "phone"}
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
              {loading ? "Kayıt yapılıyor..." : "Kayıt Ol"}
            </button>
          </form>

          <p className="text-center text-xs mt-6" style={{ color: "rgba(255,255,255,0.25)" }}>
            Zaten üye misin?{" "}
            <Link href="/login" className="font-bold transition-colors hover:text-white" style={{ color: "#3CC8C8" }}>
              Giriş Yap
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
