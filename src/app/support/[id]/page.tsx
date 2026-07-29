"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { Sidebar } from "@/components/Sidebar";
import { Card, Badge } from "@/components/ui";
import { adminFetch } from "@/lib/adminApi";
import { useAdminFetch } from "@/lib/useAdminFetch";

interface Message {
  sender: "USER" | "AGENT";
  text: string;
  createdAt: string;
}
interface TicketDetail {
  id: string;
  subject: string;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED";
  user: { name: string | null; handle: string };
  messages: Message[];
}

const STATUS_TONE = { OPEN: "danger", IN_PROGRESS: "warning", RESOLVED: "success" } as const;

export default function TicketDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: ticket, loading, error, refetch } = useAdminFetch<TicketDetail>(`/admin/tickets/${id}`);
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);

  const sendReply = async () => {
    if (!reply.trim()) return;
    setBusy(true);
    try {
      await adminFetch(`/admin/tickets/${id}/reply`, { method: "POST", body: JSON.stringify({ text: reply }) });
      setReply("");
      refetch();
    } finally {
      setBusy(false);
    }
  };

  const resolve = async () => {
    setBusy(true);
    try {
      await adminFetch(`/admin/tickets/${id}/resolve`, { method: "POST" });
      refetch();
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <div className="flex"><Sidebar /><main className="flex-1 p-8">Loading...</main></div>;
  if (error || !ticket) return <div className="flex"><Sidebar /><main className="flex-1 p-8 text-danger">{error}</main></div>;

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 max-w-3xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-navy">{ticket.subject}</h1>
            <p className="text-textMuted text-sm">{ticket.user.name ?? ticket.user.handle}</p>
          </div>
          <Badge label={ticket.status.replace("_", " ").toLowerCase()} tone={STATUS_TONE[ticket.status]} />
        </div>

        <Card className="mb-4">
          <div className="flex flex-col gap-3">
            {ticket.messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                  m.sender === "AGENT" ? "bg-successBg text-navy self-end ml-auto" : "bg-surfacePage text-navy"
                }`}
              >
                <p>{m.text}</p>
                <p className="text-[10px] text-textMuted mt-1">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Reply to the user..."
            className="w-full border border-borderSoft rounded-lg px-3 py-2 text-sm mb-3"
            rows={3}
          />
          <div className="flex gap-3">
            <button disabled={busy} onClick={sendReply} className="bg-teal text-white rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50">
              Send reply
            </button>
            {ticket.status !== "RESOLVED" && (
              <button disabled={busy} onClick={resolve} className="border border-borderSoft rounded-lg px-4 py-2 text-sm font-medium text-navy disabled:opacity-50">
                Mark resolved
              </button>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
