import { prisma } from "@/lib/db";
import { rawDb } from "@/lib/raw-db";
import Link from "next/link";

export default async function AdminDashboard() {
  const [users, trainers, posts, vlogs] = await Promise.all([
    prisma.user.count(),
    prisma.trainer.count(),
    prisma.blogPost.count(),
    prisma.vlog.count(),
  ]);
  const news = (rawDb.prepare(`SELECT COUNT(*) as count FROM "News"`).get() as { count: number }).count;
  const testimonials = (rawDb.prepare(`SELECT COUNT(*) as count FROM "Testimonial"`).get() as { count: number }).count;

  const recentUsers = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: { name: true, email: true, role: true, createdAt: true },
  });

  const stats = [
    { label: "Toplam Üye", value: users, icon: "👥", href: "/admin/users" },
    { label: "Antrenör", value: trainers, icon: "💪", href: "/admin/trainers" },
    { label: "Blog Yazısı", value: posts, icon: "📝", href: "/admin/blog" },
    { label: "Haber", value: news, icon: "📰", href: "/admin/news" },
    { label: "Müşteri Yorumu", value: testimonials, icon: "💬", href: "/admin/testimonials" },
    { label: "Vlog", value: vlogs, icon: "🎬", href: "/admin/vlogs" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-black mb-8" style={{ color: "#2a2a2a" }}>
        Genel Bakış
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}
            className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-3xl font-black mb-0.5" style={{ color: "#2a2a2a" }}>{s.value}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wide">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="font-bold text-base mb-4" style={{ color: "#2a2a2a" }}>Son Kayıt Olan Üyeler</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: "#f0f0f0" }}>
                <th className="text-left py-2 font-semibold text-gray-400 text-xs uppercase">Ad</th>
                <th className="text-left py-2 font-semibold text-gray-400 text-xs uppercase">E-posta</th>
                <th className="text-left py-2 font-semibold text-gray-400 text-xs uppercase">Rol</th>
                <th className="text-left py-2 font-semibold text-gray-400 text-xs uppercase">Tarih</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((u) => (
                <tr key={u.email} className="border-b hover:bg-gray-50" style={{ borderColor: "#f5f5f5" }}>
                  <td className="py-2.5 font-medium" style={{ color: "#2a2a2a" }}>{u.name}</td>
                  <td className="py-2.5 text-gray-500">{u.email}</td>
                  <td className="py-2.5">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={
                        u.role === "ADMIN"
                          ? { backgroundColor: "#e8fafa", color: "#3CC8C8" }
                          : { backgroundColor: "#f5f5f5", color: "#787878" }
                      }
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2.5 text-gray-400 text-xs">
                    {new Date(u.createdAt).toLocaleDateString("tr-TR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
