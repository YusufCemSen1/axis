"use client";

import { useEffect, useState } from "react";

interface IgPost {
  id: string;
  url: string;
  caption?: string;
  imageUrl?: string;
  order: number;
  active: boolean;
}

const emptyPost: Omit<IgPost, "id"> = { url: "", caption: "", imageUrl: "", order: 0, active: true };

export default function AdminInstagramPage() {
  const [posts, setPosts] = useState<IgPost[]>([]);
  const [form, setForm] = useState<Omit<IgPost, "id"> & { id?: string }>(emptyPost);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await fetch("/api/admin/instagram");
    setPosts(await r.json());
  }

  useEffect(() => { load(); }, []);

  function set(k: string, v: string | boolean | number) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function save() {
    setSaving(true);
    await fetch("/api/admin/instagram", {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setEditing(false);
    setForm(emptyPost);
    load();
  }

  async function del(id: string) {
    if (!confirm("Silinsin mi?")) return;
    await fetch("/api/admin/instagram", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Instagram Gönderileri</h1>
          <p className="text-xs text-gray-400 mt-1">
            Instagram post URL'lerini ekleyin — sitede embed olarak gösterilecek.
          </p>
        </div>
        <button onClick={() => { setForm(emptyPost); setEditing(true); }}
          className="px-5 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: "#3CC8C8" }}>
          + Gönderi Ekle
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border-2" style={{ borderColor: "#3CC8C8" }}>
          <h2 className="font-bold mb-4" style={{ color: "#2a2a2a" }}>{form.id ? "Düzenle" : "Yeni Gönderi"}</h2>
          <div className="space-y-4">
            {[
              { k: "url", label: "Instagram Post URL (https://www.instagram.com/p/...)" },
              { k: "caption", label: "Açıklama (opsiyonel)" },
              { k: "imageUrl", label: "Kapak Fotoğrafı URL (opsiyonel)" },
              { k: "order", label: "Sıra", type: "number" },
            ].map(({ k, label, type }) => (
              <div key={k}>
                <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>{label}</label>
                <input
                  type={type || "text"}
                  value={String(form[k as keyof typeof form] ?? "")}
                  onChange={(e) => set(k, type === "number" ? Number(e.target.value) : e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                  style={{ borderColor: "#e0e0e0" }}
                />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="active" checked={form.active} onChange={(e) => set("active", e.target.checked)} />
              <label htmlFor="active" className="text-sm text-gray-600">Aktif</label>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={save} disabled={saving}
              className="px-5 py-2 rounded-lg text-white text-sm font-semibold disabled:opacity-50"
              style={{ backgroundColor: "#3CC8C8" }}>
              {saving ? "Kaydediliyor..." : "Kaydet"}
            </button>
            <button onClick={() => setEditing(false)} className="px-5 py-2 rounded-lg text-sm border" style={{ borderColor: "#e0e0e0" }}>İptal</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-4 shadow-sm flex gap-4 items-start">
            {p.imageUrl ? (
              <img src={p.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
            ) : (
              <div className="w-16 h-16 rounded-lg flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: "#f5f5f5" }}>📷</div>
            )}
            <div className="flex-1 min-w-0">
              <a href={p.url} target="_blank" rel="noopener noreferrer"
                className="text-xs break-all hover:underline" style={{ color: "#3CC8C8" }}>
                {p.url}
              </a>
              {p.caption && <p className="text-xs text-gray-400 mt-1 line-clamp-2">{p.caption}</p>}
              <div className="flex gap-3 mt-2">
                <button onClick={() => { setForm(p); setEditing(true); }} className="text-xs text-blue-500 hover:underline">Düzenle</button>
                <button onClick={() => del(p.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={p.active ? { backgroundColor: "#e8fafa", color: "#3CC8C8" } : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                  {p.active ? "Aktif" : "Gizli"}
                </span>
              </div>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <div className="col-span-2 text-center py-12 text-gray-400">
            Henüz Instagram gönderisi eklenmedi.<br />
            <span className="text-xs">Instagram post URL&apos;si ekleyerek sitede gösterin.</span>
          </div>
        )}
      </div>
    </div>
  );
}
