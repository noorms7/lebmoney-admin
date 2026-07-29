"use client";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface KycCase {
  id: string;
  tierRequested: string;
  status: string;
  submittedAt: string;
  user: { name: string | null; handle: string };
}

export default function KycQueuePage() {
  const { data: cases, loading, error } = useAdminFetch<KycCase[]>("/kyc/admin/pending");

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">KYC review queue</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Tier requested</th>
                <th className="px-5 py-3 font-medium">Submitted</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>Loading...</td></tr>
              ) : cases?.length === 0 ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={4}>No pending cases</td></tr>
              ) : (
                cases?.map((c) => (
                  <tr key={c.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3">
                      <Link href={`/kyc-queue/${c.id}`} className="text-navy font-medium">
                        {c.user.name ?? c.user.handle}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-navy">{c.tierRequested.replace("_", " ")}</td>
                    <td className="px-5 py-3 text-textMuted">{new Date(c.submittedAt).toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <Badge label={c.status.toLowerCase()} tone="warning" />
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
