"use client";

import { useEffect, useState } from "react";

interface Trainer {
  id: string;
  slug: string;
  name: string;
  title: string;
  shortBio: string;
  fullBio: string;
  specialties: string;
  certifications: string;
  experience: string;
  instagram?: string;
  quote: string;
  order: number;
  active: boolean;
}

const emptyTrainer: Omit<Trainer, "id"> = {
  slug: "", name: "", title: "", shortBio: "", fullBio: "[]",
  specialties: "[]", certifications: "[]", experience: "",
  instagram: "", quote: "", order: 0, active: true,
};

export default function AdminTrainersPage() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [form, setForm] = useState<Omit<Trainer, "id"> & { id?: string }>(emptyTrainer);
  const [editing, setEditing] = useState(false);
  const [bioText, setBioText] = useState("");
  const [specText, setSpecText] = useState("");
  const [certText, setCertText] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await fetch("/api/admin/trainers");
    setTrainers(await r.json());
  }

  useEffect(() => { load(); }, []);

  function set(k: string, v: string | boolean | number) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function startNew() {
    setForm(emptyTrainer);
    setBioText(""); setSpecText(""); setCertText("");
    setEditing(true);
  }

  function startEdit(t: Trainer) {
    setForm(t);
    try { setBioText((JSON.parse(t.fullBio) as string[]).join("\n\n")); } catch { setBioText(t.fullBio); }
    try { setSpecText((JSON.parse(t.specialties) as string[]).join(", ")); } catch { setSpecText(t.specialties); }
    try { setCertText((JSON.parse(t.certifications) as string[]).join(", ")); } catch { setCertText(t.certifications); }
    setEditing(true);
  }

  async function save() {
    setSaving(true);
    const payload = {
      ...form,
      fullBio: bioText.split("\n\n").filter(Boolean),
      specialties: specText.split(",").map((s) => s.trim()).filter(Boolean),
      certifications: certText.split(",").map((s) => s.trim()).filter(Boolean),
    };
    await fetch("/api/admin/trainers", {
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
    await fetch("/api/admin/trainers", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Antrenör Yönetimi</h1>
        <button onClick={startNew}
          className="px-5 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: "#3CC8C8" }}>
          + Yeni Antrenör
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border-2" style={{ borderColor: "#3CC8C8" }}>
          <h2 className="font-bold mb-4" style={{ color: "#2a2a2a" }}>{form.id ? "Düzenle" : "Yeni Antrenör"}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { k: "name", label: "Ad Soyad" }, { k: "slug", label: "Slug" },
              { k: "title", label: "Unvan" }, { k: "experience", label: "Deneyim" },
              { k: "instagram", label: "Instagram Kullanıcı Adı" }, { k: "order", label: "Sıra", type: "number" },
            ].map(({ k, label, type }) => (
              <div key={k}>
                <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>{label}</label>
                <input type={type || "text"} value={String(form[k as keyof typeof form] ?? "")}
                  onChange={(e) => set(k, type === "number" ? Number(e.target.value) : e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                  style={{ borderColor: "#e0e0e0" }} />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-4">
            {[
              { k: "shortBio", label: "Kısa Biyografi", rows: 2, val: form.shortBio, onChange: (v: string) => set("shortBio", v) },
              { k: "quote", label: "Alıntı", rows: 2, val: form.quote, onChange: (v: string) => set("quote", v) },
            ].map(({ k, label, rows, val, onChange }) => (
              <div key={k}>
                <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>{label}</label>
                <textarea value={val} onChange={(e) => onChange(e.target.value)}
                  rows={rows} className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none focus:ring-2"
                  style={{ borderColor: "#e0e0e0" }} />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Tam Biyografi (paragrafları boş satırla ayırın)</label>
              <textarea value={bioText} onChange={(e) => setBioText(e.target.value)}
                rows={5} className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none font-mono focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Uzmanlık Alanları (virgülle)</label>
              <input type="text" value={specText} onChange={(e) => setSpecText(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Sertifikalar (virgülle)</label>
              <input type="text" value={certText} onChange={(e) => setCertText(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                style={{ borderColor: "#e0e0e0" }} />
            </div>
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
        {trainers.map((t) => (
          <div key={t.id} className="bg-white rounded-xl p-5 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0" style={{ backgroundColor: "#f5f5f5" }}>👤</div>
            <div className="flex-1">
              <p className="font-bold" style={{ color: "#2a2a2a" }}>{t.name}</p>
              <p className="text-xs" style={{ color: "#3CC8C8" }}>{t.title}</p>
              <p className="text-xs text-gray-400 mt-1">Deneyim: {t.experience}</p>
              <div className="flex gap-3 mt-2">
                <button onClick={() => startEdit(t)} className="text-xs text-blue-500 hover:underline">Düzenle</button>
                <button onClick={() => del(t.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={t.active ? { backgroundColor: "#e8fafa", color: "#3CC8C8" } : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                  {t.active ? "Aktif" : "Gizli"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
