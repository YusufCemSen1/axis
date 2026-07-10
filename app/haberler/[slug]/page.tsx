import { notFound } from "next/navigation";
import Link from "next/link";
import { rawDb } from "@/lib/raw-db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface NewsRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string | null;
  published: number;
}

function getNews(slug: string) {
  return rawDb.prepare(`SELECT * FROM "News" WHERE "slug" = ?`).get(slug) as NewsRow | undefined;
}

export async function generateStaticParams() {
  const rows = rawDb.prepare(`SELECT slug FROM "News"`).all() as { slug: string }[];
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = getNews(slug);
  if (!news) return {};
  return { title: `${news.title} | Axis Haberler`, description: news.excerpt };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = getNews(slug);
  if (!news || !news.published) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen" style={{ background: "#080808" }}>
        <div className="pt-32 pb-16 px-6 relative overflow-hidden hero-grid">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(60,200,200,0.04) 0%, transparent 70%)" }} />
          <div className="max-w-3xl mx-auto text-center relative">
            <span className="section-label block mb-4">Bizden Haberler</span>
            <h1 className="font-black text-white leading-tight" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
              {news.title}
            </h1>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-6 pb-32">
          <Link href="/haberler" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase mb-12 transition-colors hover:text-[#3CC8C8]"
            style={{ color: "rgba(255,255,255,0.3)" }}>
            ← Haberlere Dön
          </Link>

          {news.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={news.image} alt={news.title} className="w-full rounded-2xl mb-10 object-cover" style={{ aspectRatio: "16/9" }} />
          )}

          <p className="leading-relaxed text-base" style={{ color: "rgba(255,255,255,0.6)" }}>{news.content}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
