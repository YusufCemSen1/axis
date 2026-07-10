import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { IconUser } from "@/components/Icons";

export async function generateStaticParams() {
  const posts = await prisma.blogPost.findMany({ select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return {};
  return { title: `${post.title} | Axis Blog`, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, published: true } });
  if (!post) notFound();

  const content: string[] = JSON.parse(post.content);
  const tags: string[] = JSON.parse(post.tags);
  const trainer = await prisma.trainer.findFirst({ where: { name: post.authorName } });
  const related = await prisma.blogPost.findMany({
    where: { published: true, category: post.category, slug: { not: post.slug } }, take: 2,
  });

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        {/* Hero */}
        <div className="pt-32 pb-16 px-6 relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.04) 0%, transparent 70%)" }} />
          <div className="max-w-3xl mx-auto text-center relative">
            <span className="section-label block mb-4">{post.category}</span>
            <h1 className="font-black text-white leading-tight mb-6" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              <span className="font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>{post.authorName}</span>
              <span>·</span><span>{post.date}</span>
              <span>·</span><span>{post.readTime} okuma</span>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 pb-32">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase mb-12 transition-colors hover:text-[#3CC8C8]"
            style={{ color: "rgba(255,255,255,0.3)" }}>
            ← Blog&apos;a Dön
          </Link>

          {/* Author */}
          {trainer ? (
            <Link href={`/trainers/${trainer.slug}`}
              className="flex items-center gap-4 mb-10 p-4 rounded-xl group transition-all duration-300 hover:border-[rgba(60,200,200,0.2)]"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#1a1a1a", color: "rgba(255,255,255,0.3)" }}><IconUser size={20} /></div>
              <div>
                <p className="font-bold text-sm text-white group-hover:text-[#3CC8C8] transition-colors">{trainer.name}</p>
                <p className="text-xs" style={{ color: "#3CC8C8", opacity: 0.7 }}>{trainer.title}</p>
              </div>
              <span className="ml-auto text-xs" style={{ color: "#3CC8C8" }}>Profil →</span>
            </Link>
          ) : (
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#1a1a1a", color: "rgba(255,255,255,0.3)" }}><IconUser size={20} /></div>
              <p className="font-bold text-sm text-white">{post.authorName}</p>
            </div>
          )}

          {/* Content */}
          <div className="space-y-5 mb-12">
            {content.map((para, i) => (
              <p key={i} className="leading-relaxed text-base" style={{ color: "rgba(255,255,255,0.6)" }}>{para}</p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-8 mb-16" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            {tags.map((tag) => (
              <span key={tag} className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded"
                style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: "rgba(255,255,255,0.25)" }}>Benzer Yazılar</p>
              <div className="grid md:grid-cols-2 gap-4">
                {related.map((rp) => (
                  <Link key={rp.slug} href={`/blog/${rp.slug}`}
                    className="glass-card group p-5 rounded-xl">
                    <p className="font-bold text-sm text-white mb-1 group-hover:text-[#3CC8C8] transition-colors line-clamp-2">{rp.title}</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>{rp.authorName} · {rp.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
