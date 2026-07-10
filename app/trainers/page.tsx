import Link from "next/link";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IconUser } from "@/components/Icons";

export const metadata = { title: "Antrenörlerimiz | Axis Training Studio" };

export default async function TrainersPage() {
  const trainers = await prisma.trainer.findMany({ where: { active: true }, orderBy: { order: "asc" } });

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        <div className="pt-32 pb-20 px-6 text-center relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.05) 0%, transparent 70%)" }} />
          <span className="section-label block mb-4 relative">Ekibimiz</span>
          <h1 className="font-black relative" style={{ fontSize: "clamp(3rem, 10vw, 8rem)", color: "#fff", lineHeight: 0.9 }}>
            ANTR<span style={{ color: "#3CC8C8" }}>E</span>NÖRLER
          </h1>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-32">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trainers.map((t) => (
              <Link key={t.slug} href={`/trainers/${t.slug}`}
                className="group relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1"
                style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                  <div className="w-full h-full flex items-end justify-center pb-10"
                    style={{ background: "linear-gradient(to bottom, #1a1a1a, #0d0d0d)", color: "#fff" }}>
                    <span className="opacity-15 group-hover:opacity-25 transition-opacity duration-500"><IconUser size={80} /></span>
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                    style={{ background: "rgba(60,200,200,0.06)" }}>
                    <span className="font-bold text-sm tracking-widest uppercase" style={{ color: "#3CC8C8" }}>Profil →</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded"
                      style={{ background: "rgba(60,200,200,0.15)", color: "#3CC8C8", backdropFilter: "blur(8px)" }}>
                      {t.experience}
                    </span>
                  </div>
                </div>
                <div className="p-5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <h2 className="font-black text-base text-white mb-0.5 group-hover:text-[#3CC8C8] transition-colors">{t.name}</h2>
                  <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#3CC8C8", opacity: 0.6 }}>{t.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
