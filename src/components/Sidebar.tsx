"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/users", label: "Users" },
  { href: "/kyc-queue", label: "KYC Queue" },
  { href: "/transactions", label: "Transactions" },
  { href: "/support", label: "Support" },
  { href: "/billers", label: "Billers" },
  { href: "/perks", label: "Perks" },
  { href: "/roles", label: "Roles" },
  { href: "/audit-log", label: "Audit Log" },
];

/**
 * Per the Screen Inventory's Admin Dashboard module: this is the highest-
 * priority slice built first (Overview, Users, KYC Queue). Transaction
 * Monitoring, Support Tickets, Biller/Perks management, Roles, Audit Log,
 * and Compliance Reports are the next slice.
 */
export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-borderSoft bg-white min-h-screen p-4">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="w-6 h-6 rounded bg-tealDark" />
        <span className="font-semibold text-navy tracking-wide">LEBMONEY</span>
      </div>
      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const active = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                active ? "bg-successBg text-teal" : "text-textSecondary hover:bg-surfacePage"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
