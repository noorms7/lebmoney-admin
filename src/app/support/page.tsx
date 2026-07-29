"use client";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface Ticket {
  id: string;
  subject: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  updatedAt: string;
  user: { name: string | null; handle: string };
}

const STATUS_TONE = { OPEN: "danger", IN_PROGRESS: "warning", RESOLVED: "success" } as const;

export default function SupportPage() {
  const { data: tickets, loading, error } = useAdminFetch<Ticket[]>("/admin/tickets");

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Support tickets</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Subject</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>Loading...</td></tr>
              ) : (
                tickets?.map((tk) => (
                  <tr key={tk.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3">
                      <Link href={`/support/${tk.id}`} className="text-navy font-medium">
                        {tk.user.name ?? tk.user.handle}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-navy">{tk.subject}</td>
                    <td className="px-5 py-3">
                      <Badge label={tk.status.replace("_", " ").toLowerCase()} tone={STATUS_TONE[tk.status]} />
                    </td>
                    <td className="px-5 py-3 text-textMuted">{new Date(tk.updatedAt).toLocaleString()}</td>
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
