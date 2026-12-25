"use client";

import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useWorkspace } from "@/lib/storage/workspace";

export default function SupplierOverviewPage() {
  const { supplierProfile, listings, requests, quotes, orders } = useWorkspace();
  const relevant = requests.filter((item) => item.status === "open").length;

  return (
    <div className="space-y-6">
      <div>
        <p className="kicker">Supplier workspace</p>
        <h1 className="mt-2 text-3xl">Overview</h1>
        <p className="mt-2 text-muted">Counts reflect records saved in this browser session.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Crop listings" value={listings.length} />
        <Stat label="Open requests" value={relevant} />
        <Stat label="Quotations" value={quotes.length} />
        <Stat label="Orders" value={orders.length} />
      </div>
      {!supplierProfile ? (
        <EmptyState
          title="No supplier profile yet"
          copy="Prepare a profile with business details, location and contact information."
          action={<ButtonLink href="/supplier/profile">Prepare profile</ButtonLink>}
        />
      ) : (
        <p className="text-sm text-muted">Profile saved for {supplierProfile.businessName}.</p>
      )}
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
