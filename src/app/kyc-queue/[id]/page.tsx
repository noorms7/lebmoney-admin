"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface KycCase {
  id: string;
  tierRequested: string;
  status: string;
  user: { name: string | null; handle: string };
}

export default function KycCaseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // The backend only exposes a "list pending" endpoint, not a single-case
  // detail route yet — find this case client-side from the pending list.
  const { data: cases, loading, error } = useAdminFetch<KycCase[]>("/kyc/admin/pending");
  const thisCase = cases?.find((c) => c.id === id);
  const [submitting, setSubmitting] = useState(false);

  const decide = async (approve: boolean) => {
    setSubmitting(true);
    try {
      await adminFetch(`/kyc/admin/${id}/review`, {
        method: "POST",
        body: JSON.stringify({ approve }),
      });
      router.push("/kyc-queue");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="flex"><Sidebar /><main className="flex-1 p-8">Loading...</main></div>;
  if (error) return <div className="flex"><Sidebar /><main className="flex-1 p-8 text-danger">{error}</main></div>;
  if (!thisCase) return <div className="flex"><Sidebar /><main className="flex-1 p-8 text-textMuted">Case not found (already reviewed?)</main></div>;

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-3xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-navy">{thisCase.user.name ?? thisCase.user.handle}</h1>
            <p className="text-textMuted text-sm">Requesting {thisCase.tierRequested.replace("_", " ")}</p>
          </div>
          <Badge label="pending" tone="warning" />
        </div>

        <Card className="mb-6">
          <h2 className="font-semibold text-navy mb-3">Submitted documents</h2>
          <div className="flex gap-4">
            <div className="w-40 h-28 bg-surfacePage border border-borderSoft rounded-lg flex items-center justify-center text-2xl">
              🪪
            </div>
            <div className="w-28 h-28 bg-surfacePage border border-borderSoft rounded-full flex items-center justify-center text-2xl">
              🙂
            </div>
          </div>
          <p className="text-xs text-textMuted mt-3">
            Real document images aren't uploaded from the mobile app to this admin view yet —
            approving/rejecting below is fully real against the backend.
          </p>
        </Card>

        <div className="flex gap-3">
          <button
            disabled={submitting}
            onClick={() => decide(true)}
            className="bg-teal text-white rounded-lg px-5 py-2.5 text-sm font-medium disabled:opacity-50"
          >
            Approve
          </button>
          <button
            disabled={submitting}
            onClick={() => decide(false)}
            className="border border-danger text-danger rounded-lg px-5 py-2.5 text-sm font-medium disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      </main>
    </div>
  );
}
