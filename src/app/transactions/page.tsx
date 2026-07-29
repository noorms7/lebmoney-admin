"use client";
import { useState } from "react";
import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface AdminTxn {
  id: string;
  type: string;
  status: string;
  counterpartyLabel: string;
  convertedAmount: number;
  createdAt: string;
}

const STATUS_TONE: Record<string, "success" | "warning" | "danger"> = {
  COMPLETED: "success",
  PENDING: "warning",
  PROCESSING: "warning",
  FAILED: "danger",
  REVERSED: "danger",
  FLAGGED_FOR_REVIEW: "danger",
};

export default function TransactionsPage() {
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const { data: rows, loading, error } = useAdminFetch<AdminTxn[]>(
    flaggedOnly ? "/admin/transactions?flagged=true" : "/admin/transactions"
  );

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-navy">Transaction monitoring</h1>
          <label className="flex items-center gap-2 text-sm text-textSecondary">
            <input type="checkbox" checked={flaggedOnly} onChange={(e) => setFlaggedOnly(e.target.checked)} />
            Flagged only
          </label>
        </div>

        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">Counterparty</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={5}>Loading...</td></tr>
              ) : (
                rows?.map((t) => (
                  <tr key={t.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3">
                      <Link href={`/transactions/${t.id}`} className="text-navy font-medium">
                        {t.counterpartyLabel}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-navy">{t.type.replace(/_/g, " ")}</td>
                    <td className="px-5 py-3 text-navy">${t.convertedAmount.toFixed(2)}</td>
                    <td className="px-5 py-3">
                      <Badge label={t.status.replace(/_/g, " ").toLowerCase()} tone={STATUS_TONE[t.status] ?? "warning"} />
                    </td>
                    <td className="px-5 py-3 text-textMuted">{new Date(t.createdAt).toLocaleString()}</td>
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
