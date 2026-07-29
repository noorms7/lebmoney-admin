"use client";
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

type Role = "SUPPORT_AGENT" | "COMPLIANCE_OFFICER" | "SUPER_ADMIN";
interface AdminAccount {
  id: string;
  email: string;
  role: Role;
}

const ROLE_OPTIONS: Role[] = ["SUPPORT_AGENT", "COMPLIANCE_OFFICER", "SUPER_ADMIN"];
const ROLE_TONE = { SUPPORT_AGENT: "neutral", COMPLIANCE_OFFICER: "warning", SUPER_ADMIN: "danger" } as const;

export default function RolesPage() {
  const { data: roles, loading, error, refetch } = useAdminFetch<AdminAccount[]>("/admin/roles");
  const [email, setEmail] = useState("");

  const invite = async () => {
    if (!email.trim()) return;
    await adminFetch("/admin/roles", { method: "POST", body: JSON.stringify({ email }) });
    setEmail("");
    refetch();
  };

  const changeRole = async (id: string, role: Role) => {
    await adminFetch(`/admin/roles/${id}`, { method: "PATCH", body: JSON.stringify({ role }) });
    refetch();
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-3xl">
        <h1 className="text-2xl font-semibold text-navy mb-6">Roles & permissions</h1>
        {error && <p className="text-danger text-sm mb-4">{error}</p>}

        <Card className="mb-6">
          <h2 className="font-semibold text-navy mb-3">Invite a teammate</h2>
          <div className="flex gap-3">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@lebmoney.com" className="border border-borderSoft rounded-lg px-3 py-2 text-sm flex-1" />
            <button onClick={invite} className="bg-teal text-white rounded-lg px-4 py-2 text-sm font-medium">Invite</button>
          </div>
        </Card>

        <Card className="p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-textSecondary border-b border-borderSoft">
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Change</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-5 py-4 text-textMuted" colSpan={3}>Loading...</td></tr>
              ) : (
                roles?.map((r) => (
                  <tr key={r.id} className="border-b border-borderSoft last:border-0 hover:bg-surfacePage">
                    <td className="px-5 py-3 text-navy font-medium">{r.email}</td>
                    <td className="px-5 py-3"><Badge label={r.role.replace(/_/g, " ")} tone={ROLE_TONE[r.role]} /></td>
                    <td className="px-5 py-3">
                      <select value={r.role} onChange={(e) => changeRole(r.id, e.target.value as Role)} className="border border-borderSoft rounded-lg px-2 py-1 text-sm">
                        {ROLE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt.replace(/_/g, " ")}</option>
                        ))}
                      </select>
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
