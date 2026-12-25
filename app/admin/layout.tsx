import { Suspense } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";

const items = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/profiles", label: "Profiles" },
  { href: "/admin/requests", label: "Requests" },
  { href: "/admin/quotes", label: "Quotations" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/verification", label: "Verification" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-muted">Loading workspace…</div>}>
      <WorkspaceShell role="admin" items={items}>
        {children}
      </WorkspaceShell>
    </Suspense>
  );
}
