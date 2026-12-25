"use client";

import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerOverviewPage() {
  const { requests, quotes, orders } = useWorkspace();
  const openRequests = requests.filter((item) => item.status === "open").length;
  const incomingQuotes = quotes.filter((item) => item.status === "submitted").length;

  return (
    <div className="space-y-6">
      <div>
        <p className="kicker">Buyer workspace</p>
        <h1 className="mt-2 text-3xl">Overview</h1>
        <p className="mt-2 text-muted">
          Counts below reflect records saved in this browser session.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Stat label="Open requests" value={openRequests} />
        <Stat label="Incoming quotations" value={incomingQuotes} />
        <Stat label="Orders" value={orders.length} />
      </div>
      {requests.length === 0 ? (
        <EmptyState
          title="No sourcing requests yet"
          copy="Create a request with crop, quantity, quality, destination and required date."
          action={<ButtonLink href="/buyer/requests/new">Create request</ButtonLink>}
        />
      ) : (
        <ButtonLink href="/buyer/requests">View requests</ButtonLink>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="tabular mt-2 text-3xl text-ink">{value}</p>
    </div>
  );
}
