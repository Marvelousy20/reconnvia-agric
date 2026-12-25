"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { requestStatusLabels } from "@/lib/domain/catalog";
import { formatDate, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function SupplierRequestsPage() {
  const { requests, listings } = useWorkspace();
  const crops = new Set(listings.map((listing) => listing.crop.toLowerCase()));
  const relevant = requests.filter(
    (request) => request.status === "open" && (crops.size === 0 || crops.has(request.crop.toLowerCase())),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Relevant requests</h1>
        <p className="mt-2 text-muted">
          Open requests saved in this session are shown here. If crop listings exist, the list is
          limited to matching crops.
        </p>
      </div>
      {relevant.length === 0 ? (
        <EmptyState
          title="No relevant requests"
          copy="Open buyer requests will appear here when they are saved in this browser session."
        />
      ) : (
        <div className="grid gap-4">
          {relevant.map((request) => (
            <Link
              key={request.id}
              href={`/supplier/requests/${request.id}`}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl">{request.crop}</h2>
                  <p className="tabular mt-1 text-sm text-muted">
                    {formatQuantity(request.quantity, request.unit)} · {request.region}, {request.country} ·{" "}
                    {formatDate(request.requiredDate)}
                  </p>
                </div>
                <StatusChip label={requestStatusLabels[request.status]} tone={request.status} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
