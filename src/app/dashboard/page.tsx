"use client";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface Overview {
  activeUsers: number;
  volumeToday: number;
  openTickets: number;
  flaggedTransactions: number;
}
interface FlaggedTxn {
  id: string;
  counterpartyLabel: string;
  convertedAmount: number;
  flagReason: string | null;
}
interface KycCase {
  id: string;
  tierRequested: string;
  user: { name: string | null; handle: string };
}

export default function DashboardPage() {
  const overview = useAdminFetch<Overview>("/admin/overview");
  const flagged = useAdminFetch<FlaggedTxn[]>("/admin/transactions?flagged=true");
  const kycQueue = useAdminFetch<KycCase[]>("/kyc/admin/pending");

  const kpis = overview.data
    ? [
        { label: "Active users", value: overview.data.activeUsers.toLocaleString() },
        { label: "Volume today", value: `$${overview.data.volumeToday.toLocaleString()}` },
        { label: "Open tickets", value: overview.data.openTickets },
        { label: "Flagged transactions", value: overview.data.flaggedTransactions },
      ]
    : [];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-5xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Overview</h1>

        {overview.error && <p className="text-danger text-sm mb-4">{overview.error}</p>}

        <div className="grid grid-cols-4 gap-4 mb-8">
          {overview.loading
            ? [0, 1, 2, 3].map((i) => <Card key={i} className="h-20 animate-pulse" />)
            : kpis.map((kpi) => (
                <Card key={kpi.label}>
                  <p className="text-xs text-textSecondary mb-1">{kpi.label}</p>
                  <p className="text-2xl font-semibold text-navy">{kpi.value}</p>
                </Card>
              ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          <Card>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-navy">Flagged transactions</h2>
              {flagged.data && <Badge label={`${flagged.data.length} new`} tone="danger" />}
            </div>
            <div className="flex flex-col gap-3">
              {flagged.loading && <p className="text-textMuted text-sm">Loading...</p>}
              {flagged.data?.map((t) => (
                <div key={t.id} className="flex justify-between text-sm border-t border-borderSoft pt-3 first:border-0 first:pt-0">
                  <div>
                    <p className="text-navy font-medium">{t.counterpartyLabel}</p>
                    <p className="text-textMuted text-xs">{t.flagReason}</p>
                  </div>
                  <p className="text-navy font-medium">${t.convertedAmount.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-semibold text-navy">KYC review queue</h2>
              <Link href="/kyc-queue" className="text-teal text-sm font-medium">
                View all
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {kycQueue.loading && <p className="text-textMuted text-sm">Loading...</p>}
              {kycQueue.data?.map((c) => (
                <div key={c.id} className="flex justify-between text-sm border-t border-borderSoft pt-3 first:border-0 first:pt-0">
                  <p className="text-navy font-medium">{c.user.name ?? c.user.handle}</p>
                  <Badge label={c.tierRequested.replace("_", " ")} tone="warning" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
