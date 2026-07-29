"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch, AdminApiError } from "@/lib/adminApi";

interface AdminUser {
  id: string;
  name: string | null;
  handle: string;
  phone: string;
  kycTier: string;
  status: "ACTIVE" | "FROZEN" | "CLOSED";
}

const STATUS_TONE = { ACTIVE: "success", FROZEN: "warning", CLOSED: "danger" } as const;

export default function UsersPage() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(true);
      adminFetch<AdminUser[]>(`/admin/users${query ? `?q=${encodeURIComponent(query)}` : ""}`)
        .then(setUsers)
        .catch((err) => setError(err instanceof AdminApiError ? err.message : "Something went wrong"))
        .finally(() => setLoading(false));
    }, 250); // light debounce on search input
    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-5xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Users</h1>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or handle"
          className="border border-borderSoft rounded-lg px-3 py-2.5 text-sm w-80 mb-4"
        />

        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Tier</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-5 py-4 text-textMuted" colSpan={3}>
                    Loading...
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3">
                      <Link href={`/users/${u.id}`} className="text-navy font-medium">
                        {u.name ?? u.handle}
                      </Link>
                      <p className="text-textMuted text-xs">{u.handle}</p>
                    </td>
                    <td className="px-5 py-3 text-navy">{u.kycTier.replace("_", " ")}</td>
                    <td className="px-5 py-3">
                      <Badge label={u.status.toLowerCase()} tone={STATUS_TONE[u.status]} />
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
