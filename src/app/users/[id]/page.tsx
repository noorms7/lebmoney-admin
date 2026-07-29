"use client";
import { useParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface UserDetail {
  id: string;
  name: string | null;
  handle: string;
  phone: string;
  kycTier: string;
  status: "ACTIVE" | "FROZEN" | "CLOSED";
  createdAt: string;
  balances: { currency: string; amount: number }[];
}

const STATUS_TONE = { ACTIVE: "success", FROZEN: "warning", CLOSED: "danger" } as const;

export default function UserDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: user, loading, error, refetch } = useAdminFetch<UserDetail>(`/admin/users/${id}`);

  const toggleFreeze = async () => {
    if (!user) return;
    await adminFetch(`/admin/users/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: user.status === "FROZEN" ? "ACTIVE" : "FROZEN" }),
    });
    refetch();
  };

  if (loading) return <div className="flex"><Sidebar /><main className="flex-1 p-8">Loading...</main></div>;
  if (error || !user) return <div className="flex"><Sidebar /><main className="flex-1 p-8 text-danger">{error}</main></div>;

  const primaryBalance = user.balances[0];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-4xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-navy">{user.name ?? user.handle}</h1>
            <p className="text-textMuted text-sm">{user.handle} · {user.phone}</p>
          </div>
          <Badge label={user.status.toLowerCase()} tone={STATUS_TONE[user.status]} />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card>
            <p className="text-xs text-textSecondary mb-1">KYC tier</p>
            <p className="text-xl font-semibold text-navy">{user.kycTier.replace("_", " ")}</p>
          </Card>
          <Card>
            <p className="text-xs text-textSecondary mb-1">Balance</p>
            <p className="text-xl font-semibold text-navy">
              {primaryBalance ? `$${primaryBalance.amount.toFixed(2)}` : "—"}
            </p>
          </Card>
          <Card>
            <p className="text-xs text-textSecondary mb-1">Joined</p>
            <p className="text-xl font-semibold text-navy">{new Date(user.createdAt).toLocaleDateString()}</p>
          </Card>
        </div>

        <Card>
          <h2 className="font-semibold text-navy mb-3">Account actions</h2>
          <p className="text-xs text-textMuted mb-3">
            This action writes to the real Audit Log via the backend.
          </p>
          <button
            onClick={toggleFreeze}
            className="border border-borderSoft rounded-lg px-4 py-2 text-sm font-medium text-navy"
          >
            {user.status === "FROZEN" ? "Unfreeze account" : "Freeze account"}
          </button>
        </Card>
      </main>
    </div>
  );
}
