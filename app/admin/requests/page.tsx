"use client";

import { useMemo, useState } from "react";
import { TableFilter } from "@/components/admin/table-filter";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { requestStatusLabels } from "@/lib/domain/catalog";
import { formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminRequestsPage() {
  const { requests } = useWorkspace();
  const [filter, setFilter] = useState("");
  const visible = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return requests;
    return requests.filter((request) =>
      [request.crop, request.region, request.country, request.status].join(" ").toLowerCase().includes(query),
    );
  }, [filter, requests]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Requests</h1>
      {requests.length > 0 ? <TableFilter value={filter} onChange={setFilter} label="Filter requests" /> : null}
      {requests.length === 0 ? (
        <EmptyState title="No requests" copy="Saved sourcing requests will appear in this table." />
      ) : visible.length === 0 ? (
        <EmptyState title="No matching requests" copy="Try a different crop, region or status." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Crop</th>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Destination</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((request) => (
                <tr key={request.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">{request.crop}</td>
                  <td className="tabular px-4 py-3">{formatQuantity(request.quantity, request.unit)}</td>
                  <td className="px-4 py-3">
                    {request.region}, {request.country}
                  </td>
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
