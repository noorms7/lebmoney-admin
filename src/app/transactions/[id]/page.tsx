"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface AdminTxn {
  id: string;
  type: string;
  status: string;
  counterpartyLabel: string;
  convertedAmount: number;
  flagged: boolean;
  flagReason: string | null;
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

export default function TransactionDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: txn, loading, error, refetch } = useAdminFetch<AdminTxn>(`/admin/transactions/${id}`);
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const runAction = async (action: "clear_flag" | "reverse") => {
    setBusy(true);
    try {
      await adminFetch(`/admin/transactions/${id}`, { method: "PATCH", body: JSON.stringify({ action }) });
      refetch();
    } finally {
      setBusy(false);
    }
  };

  const saveAnnotation = async () => {
    if (!note.trim()) return;
    await adminFetch(`/admin/transactions/${id}/annotate`, {
      method: "POST",
      body: JSON.stringify({ note }),
    });
    setSavedNote(note);
    setNote("");
  };

  if (loading) return <div className="flex"><Sidebar /><main className="flex-1 p-8">Loading...</main></div>;
  if (error || !txn) return <div className="flex"><Sidebar /><main className="flex-1 p-8 text-danger">{error}</main></div>;

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-3xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-navy">{txn.counterpartyLabel}</h1>
            <p className="text-textMuted text-sm">{txn.type.replace(/_/g, " ")} · {txn.id}</p>
          </div>
          <Badge label={txn.status.replace(/_/g, " ").toLowerCase()} tone={STATUS_TONE[txn.status] ?? "warning"} />
        </div>

        <Card className="mb-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-textSecondary">Amount</p>
              <p className="text-navy font-medium">${txn.convertedAmount.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-textSecondary">Timestamp</p>
              <p className="text-navy font-medium">{new Date(txn.createdAt).toLocaleString()}</p>
            </div>
            {txn.flagReason && (
              <div className="col-span-2">
                <p className="text-textSecondary">Flag reason</p>
                <p className="text-danger font-medium">{txn.flagReason}</p>
              </div>
            )}
          </div>
        </Card>

        <Card className="mb-6">
          <h2 className="font-semibold text-navy mb-3">Admin actions</h2>
          <p className="text-xs text-textMuted mb-3">Every action here writes to the real Audit Log.</p>
          <div className="flex gap-3 mb-4">
            {txn.flagged && (
              <button disabled={busy} onClick={() => runAction("clear_flag")} className="bg-teal text-white rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50">
                Clear flag / mark completed
              </button>
            )}
            {txn.status !== "REVERSED" && (
              <button disabled={busy} onClick={() => runAction("reverse")} className="border border-danger text-danger rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50">
                Reverse transaction
              </button>
            )}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add an internal annotation..."
            className="w-full border border-borderSoft rounded-lg px-3 py-2 text-sm mb-2"
            rows={3}
          />
          <button onClick={saveAnnotation} className="border border-borderSoft rounded-lg px-4 py-2 text-sm font-medium text-navy">
            Save annotation
          </button>
          {savedNote && <p className="text-xs text-textMuted mt-3 border-t border-borderSoft pt-3">Saved: "{savedNote}"</p>}
        </Card>
      </main>
    </div>
  );
}
