"use client";

import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminOverviewPage() {
  const { requests, quotes, orders, reports, supplierProfile, listings } = useWorkspace();

  return (
    <div className="space-y-6">
      <div>
        <p className="kicker">Admin workspace</p>
        <h1 className="mt-2 text-3xl">Overview</h1>
        <p className="mt-2 text-muted">
          These figures are calculated from records saved in this browser session.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="Requests" value={requests.length} />
        <Stat label="Quotations" value={quotes.length} />
        <Stat label="Orders" value={orders.length} />
        <Stat label="Listings" value={listings.length} />
        <Stat label="Reports" value={reports.length} />
        <Stat label="Supplier profiles" value={supplierProfile ? 1 : 0} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="tabular mt-2 text-3xl">{value}</p>
    </div>
  );
}
