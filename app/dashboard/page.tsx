import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user!.email! },
    include: {
      memberships: {
        include: { plan: true },
        where: { active: true },
        orderBy: { endDate: "desc" },
        take: 1,
      },
    },
  });

  const activeMembership = user?.memberships[0];
  const isAdmin = (session.user as { role?: string })?.role === "ADMIN";

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-10">
            <h1 className="text-3xl font-black mb-1" style={{ color: "#2a2a2a" }}>
              Hoş geldin, {session.user?.name} 👋
            </h1>
            <p className="text-gray-500 text-sm">{session.user?.email}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Üyelik kartı */}
            <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-lg mb-4" style={{ color: "#2a2a2a" }}>
                Üyelik Durumu
              </h2>
              {activeMembership ? (
                <div>
                  <div
                    className="rounded-xl p-5 mb-4 text-white"
                    style={{ backgroundColor: activeMembership.plan.color }}
                  >
                    <p className="text-xs uppercase tracking-wide opacity-80 mb-1">Aktif Plan</p>
                    <p className="text-2xl font-black">{activeMembership.plan.name}</p>
                    <p className="text-sm opacity-80 mt-1">
                      {new Date(activeMembership.endDate).toLocaleDateString("tr-TR")} tarihine kadar geçerli
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {(JSON.parse(activeMembership.plan.features) as string[]).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <span style={{ color: "#3CC8C8" }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400 mb-4">Aktif üyeliğin bulunmuyor.</p>
                  <Link
                    href="/#memberships"
                    className="px-6 py-2.5 rounded-lg text-white text-sm font-semibold inline-block"
                    style={{ backgroundColor: "#3CC8C8" }}
                  >
                    Üyelik Planlarını Gör
                  </Link>
                </div>
              )}
            </div>

            {/* Hızlı linkler */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-base mb-4" style={{ color: "#2a2a2a" }}>Hızlı Erişim</h2>
                <div className="space-y-2">
                  {[
                    { href: "/blog", label: "Blog", icon: "📝" },
                    { href: "/vlog", label: "Vlog", icon: "🎬" },
                    { href: "/trainers", label: "Antrenörler", icon: "💪" },
                    { href: "/#contact", label: "İletişim", icon: "📍" },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                      style={{ color: "#2a2a2a" }}
                    >
                      <span>{l.icon}</span>
                      <span>{l.label}</span>
                    </Link>
                  ))}
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold mt-2"
                      style={{ backgroundColor: "#3CC8C8", color: "#fff" }}
                    >
                      <span>⚙️</span>
                      <span>Admin Paneli</span>
                    </Link>
                  )}
                </div>
              </div>

              <form action="/api/auth/signout" method="POST">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg border text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                  style={{ borderColor: "#e0e0e0" }}
                >
                  Çıkış Yap
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
