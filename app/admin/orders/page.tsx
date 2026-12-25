"use client";

import { useMemo, useState } from "react";
import { TableFilter } from "@/components/admin/table-filter";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { orderStatusLabels } from "@/lib/domain/catalog";
import { formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminOrdersPage() {
  const { orders } = useWorkspace();
  const [filter, setFilter] = useState("");
  const visible = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return orders;
    return orders.filter((order) =>
      [order.agreedTerms.crop, order.status, order.agreedTerms.deliveryLocation]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [filter, orders]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Orders</h1>
      {orders.length > 0 ? <TableFilter value={filter} onChange={setFilter} label="Filter orders" /> : null}
      {orders.length === 0 ? (
        <EmptyState title="No orders" copy="Local order drafts will appear here after quotation acceptance." />
      ) : visible.length === 0 ? (
        <EmptyState title="No matching orders" copy="Try a different crop, destination or status." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Crop</th>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr key={order.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">{order.agreedTerms.crop}</td>
                  <td className="tabular px-4 py-3">
                    {formatQuantity(order.agreedTerms.quantity, order.agreedTerms.unit)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusChip label={orderStatusLabels[order.status]} tone={order.status} />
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
