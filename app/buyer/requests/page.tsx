"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { requestStatusLabels } from "@/lib/domain/catalog";
import { formatDate, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerRequestsPage() {
  const { requests } = useWorkspace();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl">Requests</h1>
          <p className="mt-2 text-muted">Drafts stay distinct from saved requests.</p>
        </div>
        <ButtonLink href="/buyer/requests/new">Create request</ButtonLink>
      </div>
      {requests.length === 0 ? (
        <EmptyState
          title="No requests saved"
          copy="Start with a draft or save a complete sourcing request."
          action={<ButtonLink href="/buyer/requests/new">Create request</ButtonLink>}
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Crop</th>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Required</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/buyer/requests/${request.id}`} className="font-semibold text-forest">
                      {request.crop}
                    </Link>
                  </td>
                  <td className="tabular px-4 py-3">{formatQuantity(request.quantity, request.unit)}</td>
                  <td className="px-4 py-3">{formatDate(request.requiredDate)}</td>
                  <td className="px-4 py-3">
                    <StatusChip label={requestStatusLabels[request.status]} tone={request.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
