"use client";

import { useEffect, useState } from "react";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  authorName: string;
  date: string;
  category: string;
  readTime: string;
  tags: string;
  published: boolean;
}

const emptyPost: Omit<BlogPost, "id"> = {
  slug: "", title: "", excerpt: "", content: "[]", authorName: "",
  date: new Date().toISOString().slice(0, 10), category: "Antrenman",
  readTime: "5 dk", tags: "[]", published: true,
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [form, setForm] = useState<Omit<BlogPost, "id"> & { id?: string }>(emptyPost);
  const [editing, setEditing] = useState(false);
  const [contentText, setContentText] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await fetch("/api/admin/blog");
    setPosts(await r.json());
  }

  useEffect(() => { load(); }, []);

  function set(k: string, v: string | boolean) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function startNew() {
    setForm(emptyPost);
    setContentText("");
    setTagsText("");
    setEditing(true);
  }

  function startEdit(p: BlogPost) {
    setForm(p);
    try { setContentText((JSON.parse(p.content) as string[]).join("\n\n")); } catch { setContentText(p.content); }
    try { setTagsText((JSON.parse(p.tags) as string[]).join(", ")); } catch { setTagsText(p.tags); }
    setEditing(true);
  }

  async function save() {
    setSaving(true);
    const payload = {
      ...form,
      content: contentText.split("\n\n").filter(Boolean),
      tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
    };
    await fetch("/api/admin/blog", {
      method: form.id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    setEditing(false);
    load();
  }

  async function del(id: string) {
    if (!confirm("Silinsin mi?")) return;
    await fetch("/api/admin/blog", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Blog Yönetimi</h1>
        <button onClick={startNew}
          className="px-5 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: "#3CC8C8" }}>
          + Yeni Yazı
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border-2" style={{ borderColor: "#3CC8C8" }}>
          <h2 className="font-bold mb-4" style={{ color: "#2a2a2a" }}>{form.id ? "Düzenle" : "Yeni Yazı"}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { k: "title", label: "Başlık" },
              { k: "slug", label: "Slug (URL)" },
              { k: "authorName", label: "Yazar Adı" },
              { k: "date", label: "Tarih", type: "date" },
              { k: "category", label: "Kategori" },
              { k: "readTime", label: "Okuma Süresi" },
            ].map(({ k, label, type }) => (
              <div key={k}>
                <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>{label}</label>
                <input type={type || "text"} value={String(form[k as keyof typeof form] ?? "")}
                  onChange={(e) => set(k, e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                  style={{ borderColor: "#e0e0e0" }} />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Özet</label>
              <textarea value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)}
                rows={2} className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>
                İçerik (paragrafları boş satırla ayırın)
              </label>
              <textarea value={contentText} onChange={(e) => setContentText(e.target.value)}
                rows={8} className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none font-mono focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>
                Etiketler (virgülle ayırın)
              </label>
              <input type="text" value={tagsText} onChange={(e) => setTagsText(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="pub" checked={form.published} onChange={(e) => set("published", e.target.checked)} />
              <label htmlFor="pub" className="text-sm text-gray-600">Yayında</label>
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

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#f9f9f9", borderBottom: "1px solid #f0f0f0" }}>
              {["Başlık", "Yazar", "Kategori", "Tarih", "Durum", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50" style={{ borderColor: "#f5f5f5" }}>
                <td className="px-4 py-3 font-medium max-w-xs truncate" style={{ color: "#2a2a2a" }}>{p.title}</td>
                <td className="px-4 py-3 text-gray-500">{p.authorName}</td>
                <td className="px-4 py-3 text-gray-500">{p.category}</td>
                <td className="px-4 py-3 text-gray-400">{p.date}</td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={p.published ? { backgroundColor: "#e8fafa", color: "#3CC8C8" } : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                    {p.published ? "Yayında" : "Gizli"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => startEdit(p)} className="text-xs text-blue-500 mr-3 hover:underline">Düzenle</button>
                  <button onClick={() => del(p.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr><td colSpan={6} className="text-center py-8 text-gray-400">Henüz blog yazısı yok.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
