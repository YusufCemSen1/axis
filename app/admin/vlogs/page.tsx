"use client";

import { useEffect, useState } from "react";

interface Vlog {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  date: string;
  duration: string;
  category: string;
  published: boolean;
  order: number;
}

const empty: Omit<Vlog, "id"> = {
  title: "", description: "", youtubeId: "", date: new Date().toISOString().slice(0, 10),
  duration: "", category: "Antrenman", published: true, order: 0,
};

export default function AdminVlogsPage() {
  const [vlogs, setVlogs] = useState<Vlog[]>([]);
  const [form, setForm] = useState<Omit<Vlog, "id"> & { id?: string }>(empty);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await fetch("/api/admin/vlogs");
    setVlogs(await r.json());
  }

  useEffect(() => { load(); }, []);

  function set(k: string, v: string | boolean | number) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function startNew() {
    setForm(empty);
    setEditing(true);
  }

  function startEdit(v: Vlog) {
    setForm(v);
    setEditing(true);
  }

  async function save() {
    setSaving(true);
    const method = form.id ? "PUT" : "POST";
    await fetch("/api/admin/vlogs", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setEditing(false);
    setForm(empty);
    load();
  }

  async function del(id: string) {
    if (!confirm("Silmek istediğine emin misin?")) return;
    await fetch("/api/admin/vlogs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Vlog Yönetimi</h1>
        <button
          onClick={startNew}
          className="px-5 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: "#3CC8C8" }}
        >
          + Yeni Vlog
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border-2" style={{ borderColor: "#3CC8C8" }}>
          <h2 className="font-bold mb-4" style={{ color: "#2a2a2a" }}>{form.id ? "Düzenle" : "Yeni Vlog"}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { k: "title", label: "Başlık" },
              { k: "youtubeId", label: "YouTube Video ID" },
              { k: "date", label: "Tarih", type: "date" },
              { k: "duration", label: "Süre (ör: 14:38)" },
              { k: "category", label: "Kategori" },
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
          </div>
          <div className="mt-4">
            <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Açıklama</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2"
              style={{ borderColor: "#e0e0e0" }}
            />
          </div>
          <div className="flex items-center gap-2 mt-4">
            <input type="checkbox" id="pub" checked={form.published} onChange={(e) => set("published", e.target.checked)} />
            <label htmlFor="pub" className="text-sm text-gray-600">Yayında</label>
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
              {["Thumbnail", "Başlık", "Kategori", "Tarih", "Durum", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {vlogs.map((v) => (
              <tr key={v.id} className="border-b hover:bg-gray-50" style={{ borderColor: "#f5f5f5" }}>
                <td className="px-4 py-3">
                  <img src={`https://img.youtube.com/vi/${v.youtubeId}/default.jpg`} alt={v.title} className="w-16 h-10 object-cover rounded" />
                </td>
                <td className="px-4 py-3 font-medium" style={{ color: "#2a2a2a" }}>{v.title}</td>
                <td className="px-4 py-3 text-gray-500">{v.category}</td>
                <td className="px-4 py-3 text-gray-400">{v.date}</td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={v.published ? { backgroundColor: "#e8fafa", color: "#3CC8C8" } : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                    {v.published ? "Yayında" : "Gizli"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => startEdit(v)} className="text-xs text-blue-500 mr-3 hover:underline">Düzenle</button>
                  <button onClick={() => del(v.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                </td>
              </tr>
            ))}
            {vlogs.length === 0 && (
              <tr><td colSpan={6} className="text-center py-8 text-gray-400 text-sm">Henüz vlog yok.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
