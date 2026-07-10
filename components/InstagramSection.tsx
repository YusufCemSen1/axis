import { IconCamera } from "./Icons";

interface IgPost { id: string; url: string; caption?: string | null; imageUrl?: string | null; }

export default function InstagramSection({ posts, handle }: { posts: IgPost[]; handle: string }) {
  return (
    <section id="instagram" className="py-32 px-6" style={{ background: "#0b0f17" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <span className="section-label block mb-4">Sosyal Medya</span>
          <h2 className="font-black leading-none mb-4" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#fff" }}>
            @<span style={{ color: "#3CC8C8" }}>{handle}</span>
          </h2>
          <a href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noopener noreferrer"
            className="btn-outline inline-block mt-6">
            Instagram&apos;da Takip Et
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-3 md:grid-cols-9 gap-1 rounded-2xl overflow-hidden">
            {posts.map((p) => (
              <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer"
                className="aspect-square overflow-hidden group relative">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.caption || ""}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 brightness-75 group-hover:brightness-100" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ background: "#1c2235", color: "rgba(255,255,255,0.25)" }}>
                    <IconCamera size={28} />
                  </div>
                )}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: "rgba(60,200,200,0.15)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3CC8C8" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1.5" fill="#3CC8C8" stroke="none"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
            <a href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-4 px-10 py-5 rounded-2xl font-bold text-white text-sm tracking-wider uppercase transition-all hover:scale-105 duration-300"
              style={{ background: "linear-gradient(135deg, #E1306C 0%, #833AB4 50%, #405DE6 100%)", boxShadow: "0 20px 40px rgba(225,48,108,0.2)" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="2"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="white"/>
              </svg>
              @{handle}
            </a>
            <p className="text-xs mt-6" style={{ color: "rgba(255,255,255,0.2)" }}>
              Admin panelinden Instagram gönderileri ekleyin.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
