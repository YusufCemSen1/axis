import Link from "next/link";

interface Vlog { id: string; title: string; youtubeId: string; duration: string; category: string; description: string; }

export default function VlogPreview({ vlogs }: { vlogs: Vlog[] }) {
  return (
    <section id="vlog" className="py-32 px-6 relative overflow-hidden" style={{ background: "#0e1320" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="section-label block mb-4">Video İçerik</span>
            <h2 className="font-black leading-none" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
              Hareket<br />
              <span style={{ color: "#3CC8C8" }}>Vlog</span>
            </h2>
          </div>
          <Link href="/vlog" className="reveal delay-200 btn-outline self-start md:self-end">
            Tüm Videolar →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vlogs.map((v, i) => (
            <Link key={v.id} href="/vlog"
              className={`reveal delay-${i * 150} group relative rounded-2xl overflow-hidden block`}
              style={{ background: "#111" }}>
              <div className="relative overflow-hidden">
                <img
                  src={`https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`}
                  alt={v.title}
                  className="w-full transition-transform duration-700 group-hover:scale-105"
                  style={{ aspectRatio: "16/9", objectFit: "cover", filter: "brightness(0.7) saturate(0.8)" }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "rgba(0,0,0,0.5)" }}>
                  <div className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "#3CC8C8", boxShadow: "0 0 30px rgba(60,200,200,0.4)" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#000">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                {/* Duration */}
                <div className="absolute bottom-3 right-3 text-xs font-bold px-2 py-0.5 rounded"
                  style={{ background: "rgba(0,0,0,0.8)", color: "#fff" }}>{v.duration}</div>
                {/* Category */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                    style={{ background: "rgba(60,200,200,0.2)", color: "#3CC8C8", backdropFilter: "blur(8px)" }}>{v.category}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-sm text-white mb-1 group-hover:text-[#3CC8C8] transition-colors line-clamp-2">{v.title}</h3>
                <p className="text-xs line-clamp-1" style={{ color: "rgba(255,255,255,0.5)" }}>{v.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
