"use client";

import { useEffect, useState } from "react";

interface Plan {
  id: string;
  name: string;
  price: number;
  duration: number;
  features: string;
  color: string;
  popular: boolean;
  active: boolean;
  order: number;
}

const emptyPlan: Omit<Plan, "id"> = {
  name: "", price: 0, duration: 30, features: "[]",
  color: "#3CC8C8", popular: false, active: true, order: 0,
};

export default function AdminMembershipsPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [form, setForm] = useState<Omit<Plan, "id"> & { id?: string }>(emptyPlan);
  const [editing, setEditing] = useState(false);
  const [featText, setFeatText] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const r = await fetch("/api/admin/memberships");
    setPlans(await r.json());
  }

  useEffect(() => { load(); }, []);

  function set(k: string, v: string | boolean | number) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function startEdit(p: Plan) {
    setForm(p);
    try { setFeatText((JSON.parse(p.features) as string[]).join("\n")); } catch { setFeatText(p.features); }
    setEditing(true);
  }

  async function save() {
    setSaving(true);
    const payload = { ...form, features: featText.split("\n").map((f) => f.trim()).filter(Boolean) };
    await fetch("/api/admin/memberships", {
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
    await fetch("/api/admin/memberships", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Üyelik Planları</h1>
        <button onClick={() => { setForm(emptyPlan); setFeatText(""); setEditing(true); }}
          className="px-5 py-2 rounded-lg text-white font-semibold text-sm"
          style={{ backgroundColor: "#3CC8C8" }}>
          + Yeni Plan
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6 border-2" style={{ borderColor: "#3CC8C8" }}>
          <h2 className="font-bold mb-4" style={{ color: "#2a2a2a" }}>{form.id ? "Düzenle" : "Yeni Plan"}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { k: "name", label: "Plan Adı" },
              { k: "price", label: "Fiyat (TL)", type: "number" },
              { k: "duration", label: "Süre (gün)", type: "number" },
              { k: "color", label: "Renk (hex)", type: "color" },
              { k: "order", label: "Sıra", type: "number" },
            ].map(({ k, label, type }) => (
              <div key={k}>
                <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>{label}</label>
                <input type={type || "text"} value={String(form[k as keyof typeof form] ?? "")}
                  onChange={(e) => set(k, (type === "number") ? Number(e.target.value) : e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                  style={{ borderColor: "#e0e0e0" }} />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>Özellikler (her satıra bir özellik)</label>
            <textarea value={featText} onChange={(e) => setFeatText(e.target.value)}
              rows={5} className="w-full border rounded-lg px-3 py-2 text-sm outline-none resize-none font-mono focus:ring-2"
              style={{ borderColor: "#e0e0e0" }} />
          </div>
          <div className="flex gap-6 mt-4">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={form.popular} onChange={(e) => set("popular", e.target.checked)} />
              Popüler
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={form.active} onChange={(e) => set("active", e.target.checked)} />
              Aktif
            </label>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((p) => (
          <div key={p.id} className="bg-white rounded-xl overflow-hidden shadow-sm">
            <div className="h-2" style={{ backgroundColor: p.color }} />
            <div className="p-5">
              <div className="flex items-start justify-between mb-1">
                <p className="font-black text-lg" style={{ color: "#2a2a2a" }}>{p.name}</p>
                {p.popular && <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: p.color }}>Popüler</span>}
              </div>
              <p className="font-bold text-2xl mb-1" style={{ color: p.color }}>₺{p.price}<span className="text-sm font-normal text-gray-400">/ay</span></p>
              <ul className="space-y-1 mb-4">
                {(JSON.parse(p.features) as string[]).map((f: string) => (
                  <li key={f} className="text-xs text-gray-500 flex items-start gap-1"><span style={{ color: p.color }}>✓</span>{f}</li>
                ))}
              </ul>
              <div className="flex gap-3">
                <button onClick={() => startEdit(p)} className="text-xs text-blue-500 hover:underline">Düzenle</button>
                <button onClick={() => del(p.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={p.active ? { backgroundColor: "#e8fafa", color: "#3CC8C8" } : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                  {p.active ? "Aktif" : "Gizli"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
