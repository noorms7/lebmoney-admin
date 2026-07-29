"use client";
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface Perk {
  id: string;
  title: string;
  description: string;
  cashbackPercent: number | null;
  active: boolean;
}

export default function PerksPage() {
  const { data: perks, loading, error, refetch } = useAdminFetch<Perk[]>("/admin/perks");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addPerk = async () => {
    if (!title.trim()) return;
    await adminFetch("/admin/perks", { method: "POST", body: JSON.stringify({ title, description }) });
    setTitle("");
    setDescription("");
    refetch();
  };

  const toggle = async (id: string) => {
    await adminFetch(`/admin/perks/${id}/toggle`, { method: "PATCH" });
    refetch();
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Perks & offers management</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="mb-6">
          <h2 className="font-semibold text-navy mb-3">Create an offer</h2>
          <div className="flex flex-col gap-3">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Offer title" className="border border-borderSoft rounded-lg px-3 py-2 text-sm" />
            <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="border border-borderSoft rounded-lg px-3 py-2 text-sm" />
            <button onClick={addPerk} className="bg-teal text-white rounded-lg px-4 py-2 text-sm font-medium self-start">Publish offer</button>
          </div>
        </Card>

        {loading ? (
          <p className="text-textMuted text-sm">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {perks?.map((p) => (
              <Card key={p.id}>
                <div className="flex justify-between items-start mb-2">
                  <p className="text-navy font-medium">{p.title}</p>
                  <Badge label={p.active ? "active" : "inactive"} tone={p.active ? "success" : "neutral"} />
                </div>
                <p className="text-textMuted text-sm mb-3">{p.description}</p>
                {p.cashbackPercent != null && <p className="text-xs text-teal font-medium mb-3">{p.cashbackPercent}% cashback</p>}
                <button onClick={() => toggle(p.id)} className="text-teal text-sm font-medium">
                  {p.active ? "Deactivate" : "Activate"}
                </button>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
