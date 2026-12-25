import { Suspense } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";

const items = [
  { href: "/buyer", label: "Overview" },
  { href: "/buyer/requests", label: "Requests" },
  { href: "/buyer/requests/new", label: "Create request" },
  { href: "/buyer/suppliers", label: "Suppliers" },
  { href: "/buyer/quotes", label: "Quotations" },
  { href: "/buyer/orders", label: "Orders" },
  { href: "/buyer/reports", label: "Issue reports" },
];

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-muted">Loading workspace…</div>}>
      <WorkspaceShell role="buyer" items={items}>
        {children}
      </WorkspaceShell>
    </Suspense>
  );
}
