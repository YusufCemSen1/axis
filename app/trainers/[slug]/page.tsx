import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IconUser } from "@/components/Icons";

export async function generateStaticParams() {
  const trainers = await prisma.trainer.findMany({ select: { slug: true } });
  return trainers.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = await prisma.trainer.findUnique({ where: { slug } });
  if (!t) return {};
  return { title: `${t.name} | Axis Training Studio`, description: t.shortBio };
}

export default async function TrainerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trainer = await prisma.trainer.findUnique({ where: { slug } });
  if (!trainer) notFound();

  const trainerPosts = await prisma.blogPost.findMany({ where: { published: true, authorName: trainer.name }, orderBy: { date: "desc" } });
  const fullBio: string[] = JSON.parse(trainer.fullBio);
  const specialties: string[] = JSON.parse(trainer.specialties);
  const certifications: string[] = JSON.parse(trainer.certifications);

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        {/* Hero */}
        <div className="pt-32 pb-20 px-6 relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.04) 0%, transparent 70%)" }} />
          <div className="max-w-7xl mx-auto relative">
            <Link href="/trainers"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase mb-10 transition-colors hover:text-[#3CC8C8]"
              style={{ color: "rgba(255,255,255,0.3)" }}>
              ← Tüm Antrenörler
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="section-label block mb-4">{trainer.title}</span>
                <h1 className="font-black text-white leading-none mb-6" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
                  {trainer.name}
                </h1>
                <blockquote className="text-base italic mb-6 pl-4" style={{ color: "rgba(255,255,255,0.4)", borderLeft: "2px solid #3CC8C8" }}>
                  &ldquo;{trainer.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-xs font-bold tracking-widest px-3 py-1.5 rounded-lg"
                    style={{ background: "rgba(60,200,200,0.1)", color: "#3CC8C8", border: "1px solid rgba(60,200,200,0.2)" }}>
                    {trainer.experience} Deneyim
                  </span>
                  {trainer.instagram && (
                    <a href={`https://www.instagram.com/${trainer.instagram}/`} target="_blank" rel="noopener noreferrer"
                      className="btn-outline !py-2 !px-4 !text-[10px]">
                      Instagram →
                    </a>
                  )}
                </div>
              </div>

              {/* Avatar */}
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4", maxWidth: "320px" }}>
                <div className="w-full h-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1a1a1a, #0d0d0d)", color: "#fff" }}>
                  <span className="opacity-20"><IconUser size={140} /></span>
                </div>
                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2" style={{ borderColor: "#3CC8C8" }} />
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2" style={{ borderColor: "#3CC8C8" }} />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2" style={{ borderColor: "#3CC8C8" }} />
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2" style={{ borderColor: "#3CC8C8" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 pb-32">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Bio & Posts */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl p-8" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h2 className="font-black text-xl text-white mb-6">Biyografi</h2>
                {fullBio.map((para, i) => (
                  <p key={i} className="leading-relaxed mb-4 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{para}</p>
                ))}
              </div>

              {trainerPosts.length > 0 && (
                <div className="rounded-2xl p-8" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <h2 className="font-black text-xl text-white mb-6">Blog Yazıları</h2>
                  {trainerPosts.map((p) => (
                    <Link key={p.slug} href={`/blog/${p.slug}`}
                      className="flex items-start gap-3 group mb-4 p-3 rounded-lg transition-all duration-200 hover:[border-left-color:#3CC8C8]"
                      style={{ borderLeft: "2px solid rgba(60,200,200,0.2)" }}>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white group-hover:text-[#3CC8C8] transition-colors">{p.title}</p>
                        <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>{p.date} · {p.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl p-6" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h3 className="font-bold text-sm text-white mb-4">Uzmanlık</h3>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((s) => (
                    <span key={s} className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase"
                      style={{ background: "rgba(60,200,200,0.1)", color: "#3CC8C8", border: "1px solid rgba(60,200,200,0.2)" }}>{s}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-6" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.05)" }}>
                <h3 className="font-bold text-sm text-white mb-4">Sertifikalar</h3>
                <ul className="space-y-3">
                  {certifications.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                      <span style={{ color: "#3CC8C8" }} className="mt-0.5">✓</span>{c}
                    </li>
                  ))}
                </ul>
              </div>

              <a href="/#contact" className="btn-primary block text-center">
                Ders Almak İçin İletişim
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
