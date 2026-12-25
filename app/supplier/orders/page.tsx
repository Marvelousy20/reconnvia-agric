"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { orderStatusLabels } from "@/lib/domain/catalog";
import { formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function SupplierOrdersPage() {
  const { orders } = useWorkspace();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Orders</h1>
      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          copy="Order drafts appear here after a buyer accepts a quotation in this session."
        />
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/supplier/orders/${order.id}`}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl">{order.agreedTerms.crop}</h2>
                  <p className="tabular mt-1 text-sm text-muted">
                    {formatQuantity(order.agreedTerms.quantity, order.agreedTerms.unit)}
                  </p>
                </div>
                <StatusChip label={orderStatusLabels[order.status]} tone={order.status} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
