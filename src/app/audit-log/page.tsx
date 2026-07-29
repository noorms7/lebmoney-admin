"use client";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  createdAt: string;
}

export default function AuditLogPage() {
  const { data: entries, loading, error } = useAdminFetch<AuditEntry[]>("/admin/audit-log");

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Audit log</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">Actor</th>
                <th className="px-5 py-3 font-medium">Action</th>
                <th className="px-5 py-3 font-medium">Target</th>
                <th className="px-5 py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>Loading...</td></tr>
              ) : entries?.length === 0 ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>No entries yet — actions taken elsewhere in the dashboard will appear here.</td></tr>
              ) : (
                entries?.map((entry) => (
                  <tr key={entry.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3 text-navy font-medium">{entry.actor}</td>
                    <td className="px-5 py-3 text-navy">{entry.action}</td>
                    <td className="px-5 py-3 text-textSecondary">{entry.target}</td>
                    <td className="px-5 py-3 text-textMuted">{new Date(entry.createdAt).toLocaleString()}</td>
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
