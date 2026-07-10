"use client";

import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  async function load() {
    const r = await fetch("/api/admin/users");
    setUsers(await r.json());
  }

  useEffect(() => { load(); }, []);

  async function toggleRole(user: User) {
    const newRole = user.role === "ADMIN" ? "MEMBER" : "ADMIN";
    await fetch("/api/admin/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, role: newRole }),
    });
    load();
  }

  async function del(id: string) {
    if (!confirm("Bu kullanıcıyı silmek istediğine emin misin?")) return;
    await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-black" style={{ color: "#2a2a2a" }}>Kullanıcılar</h1>
        <span className="text-sm text-gray-400">{users.length} kullanıcı</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#f9f9f9", borderBottom: "1px solid #f0f0f0" }}>
              {["Ad Soyad", "E-posta", "Telefon", "Rol", "Kayıt Tarihi", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b hover:bg-gray-50" style={{ borderColor: "#f5f5f5" }}>
                <td className="px-4 py-3 font-medium" style={{ color: "#2a2a2a" }}>{u.name}</td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3 text-gray-400">{u.phone || "—"}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleRole(u)}
                    className="text-xs px-2 py-0.5 rounded-full font-medium hover:opacity-80 transition-opacity"
                    style={u.role === "ADMIN"
                      ? { backgroundColor: "#e8fafa", color: "#3CC8C8" }
                      : { backgroundColor: "#f5f5f5", color: "#787878" }}>
                    {u.role}
                  </button>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">
                  {new Date(u.createdAt).toLocaleDateString("tr-TR")}
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => del(u.id)} className="text-xs text-red-400 hover:underline">Sil</button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan={6} className="text-center py-8 text-gray-400">Kullanıcı bulunamadı.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
