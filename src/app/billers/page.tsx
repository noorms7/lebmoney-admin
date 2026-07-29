"use client";
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface Biller {
  id: string;
  name: string;
  category: string;
  active: boolean;
}

export default function BillersPage() {
  const { data: billers, loading, error, refetch } = useAdminFetch<Biller[]>("/admin/billers");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  const addBiller = async () => {
    if (!name.trim()) return;
    await adminFetch("/admin/billers", { method: "POST", body: JSON.stringify({ name, category: category || "Other" }) });
    setName("");
    setCategory("");
    refetch();
  };

  const toggle = async (id: string) => {
    await adminFetch(`/admin/billers/${id}/toggle`, { method: "PATCH" });
    refetch();
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Biller management</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="mb-6">
          <h2 className="font-semibold text-navy mb-3">Add a biller</h2>
          <div className="flex gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Biller name" className="border border-borderSoft rounded-lg px-3 py-2 text-sm flex-1" />
            <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="border border-borderSoft rounded-lg px-3 py-2 text-sm w-40" />
            <button onClick={addBiller} className="bg-teal text-white rounded-lg px-4 py-2 text-sm font-medium">Add</button>
          </div>
        </Card>

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>Loading...</td></tr>
              ) : (
                billers?.map((b) => (
                  <tr key={b.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3 text-navy font-medium">{b.name}</td>
                    <td className="px-5 py-3 text-textSecondary">{b.category}</td>
                    <td className="px-5 py-3"><Badge label={b.active ? "active" : "inactive"} tone={b.active ? "success" : "neutral"} /></td>
                    <td className="px-5 py-3">
                      <button onClick={() => toggle(b.id)} className="text-teal text-sm font-medium">
                        {b.active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  );
}
