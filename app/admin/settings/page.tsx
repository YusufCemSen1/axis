"use client";

import { useEffect, useState } from "react";

const settingGroups = [
  {
    label: "Hero Bölümü",
    keys: ["hero_title", "hero_subtitle", "hero_description"],
    labels: { hero_title: "Başlık", hero_subtitle: "Alt Başlık", hero_description: "Açıklama" },
  },
  {
    label: "İstatistikler",
    keys: ["stat_members", "stat_trainers", "stat_years"],
    labels: { stat_members: "Üye Sayısı", stat_trainers: "Antrenör Sayısı", stat_years: "Deneyim (yıl)" },
  },
  {
    label: "İletişim Bilgileri",
    keys: ["contact_address", "contact_phone", "contact_email", "contact_hours_weekday", "contact_hours_weekend"],
    labels: {
      contact_address: "Adres",
      contact_phone: "Telefon",
      contact_email: "E-posta",
      contact_hours_weekday: "Hafta içi saatler",
      contact_hours_weekend: "Hafta sonu saatler",
    },
  },
  {
    label: "Sosyal Medya",
    keys: ["instagram_handle", "youtube_channel"],
    labels: { instagram_handle: "Instagram kullanıcı adı", youtube_channel: "YouTube Kanal ID" },
  },
  {
    label: "Hakkımızda",
    keys: ["about_text"],
    labels: { about_text: "Açıklama metni" },
  },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.json()).then(setSettings);
  }, []);

  function set(key: string, value: string) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  async function save() {
    setSaving(true);
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Site Ayarları</h1>
        <button
          onClick={save}
          disabled={saving}
          className="px-6 py-2.5 rounded-lg text-white font-semibold text-sm disabled:opacity-50 transition-opacity hover:opacity-90"
          style={{ backgroundColor: saved ? "#22c55e" : "#3CC8C8" }}
        >
          {saving ? "Kaydediliyor..." : saved ? "✓ Kaydedildi" : "Kaydet"}
        </button>
      </div>

      <div className="space-y-6">
        {settingGroups.map((group) => (
          <div key={group.label} className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="font-bold text-base mb-4" style={{ color: "#2a2a2a" }}>{group.label}</h2>
            <div className="space-y-4">
              {group.keys.map((key) => (
                <div key={key}>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#787878" }}>
                    {(group.labels as unknown as Record<string, string>)[key]}
                  </label>
                  {key === "hero_description" || key === "about_text" ? (
                    <textarea
                      value={settings[key] ?? ""}
                      onChange={(e) => set(key, e.target.value)}
                      rows={3}
                      className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 resize-none"
                      style={{ borderColor: "#e0e0e0" }}
                    />
                  ) : (
                    <input
                      type="text"
                      value={settings[key] ?? ""}
                      onChange={(e) => set(key, e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2"
                      style={{ borderColor: "#e0e0e0" }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
