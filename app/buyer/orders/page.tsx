"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { orderStatusLabels } from "@/lib/domain/catalog";
import { formatMoney, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerOrdersPage() {
  const { orders } = useWorkspace();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Orders</h1>
      {orders.length === 0 ? (
        <EmptyState
          title="No order drafts yet"
          copy="An order draft is created after you confirm acceptance of a quotation."
          action={<ButtonLink href="/buyer/quotes">Review quotations</ButtonLink>}
        />
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/buyer/orders/${order.id}`}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl">{order.agreedTerms.crop}</h2>
                  <p className="tabular mt-1 text-sm text-muted">
                    {formatQuantity(order.agreedTerms.quantity, order.agreedTerms.unit)} ·{" "}
                    {formatMoney(order.agreedTerms.unitPrice, order.agreedTerms.currency)} per{" "}
                    {order.agreedTerms.unit}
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
