"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const links = [
  { href: "/admin", label: "Genel Bakış", icon: "📊" },
  { href: "/admin/settings", label: "Site Ayarları", icon: "⚙️" },
  { href: "/admin/trainers", label: "Antrenörler", icon: "💪" },
  { href: "/admin/blog", label: "Blog", icon: "📝" },
  { href: "/admin/news", label: "Haberler", icon: "📰" },
  { href: "/admin/testimonials", label: "Yorumlar", icon: "💬" },
  { href: "/admin/vlogs", label: "Vlog", icon: "🎬" },
  { href: "/admin/instagram", label: "Instagram", icon: "📷" },
  { href: "/admin/memberships", label: "Üyelik Planları", icon: "⭐" },
  { href: "/admin/users", label: "Kullanıcılar", icon: "👥" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 min-h-screen flex flex-col py-6 px-3 shadow-sm shrink-0" style={{ backgroundColor: "#2a2a2a" }}>
      <div className="text-center mb-8 px-3">
        <p className="text-xl font-black tracking-widest">
          <span style={{ color: "#787878" }}>A</span>
          <span style={{ color: "#3CC8C8" }}>X</span>
          <span style={{ color: "#787878" }}>IS</span>
        </p>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">Admin Panel</p>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors"
              style={
                active
                  ? { backgroundColor: "#3CC8C8", color: "#fff" }
                  : { color: "#9a9a9a" }
              }
            >
              <span className="text-base">{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 mt-6">
        <Link href="/" className="flex items-center gap-2 px-3 py-2 text-xs text-gray-500 hover:text-white transition-colors rounded-lg">
          ← Siteye Dön
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs text-gray-500 hover:text-red-400 transition-colors rounded-lg"
        >
          🚪 Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
