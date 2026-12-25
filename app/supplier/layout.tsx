import { Suspense } from "react";
import { WorkspaceShell } from "@/components/layout/workspace-shell";

const items = [
  { href: "/supplier", label: "Overview" },
  { href: "/supplier/profile", label: "Profile" },
  { href: "/supplier/listings", label: "Crop listings" },
  { href: "/supplier/requests", label: "Relevant requests" },
  { href: "/supplier/quotes", label: "Quotations" },
  { href: "/supplier/orders", label: "Orders" },
];

export default function SupplierLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="container-page py-10 text-sm text-muted">Loading workspace…</div>}>
      <WorkspaceShell role="supplier" items={items}>
        {children}
      </WorkspaceShell>
    </Suspense>
  );
}
