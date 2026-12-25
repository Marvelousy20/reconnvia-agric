"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Textarea } from "@/components/ui/field";
import { StatusChip } from "@/components/ui/status-chip";
import { orderStatusLabels } from "@/lib/domain/catalog";
import { nextStatuses } from "@/lib/domain/orders";
import { formatDate, formatDateTime, formatMoney, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export function OrderDetail({
  orderId,
  role,
}: {
  orderId: string;
  role: "buyer" | "supplier";
}) {
  const { orders, updateOrderStatus, confirmReceipt, saveOrderNotes } = useWorkspace();
  const order = orders.find((item) => item.id === orderId);
  const [paymentNotes, setPaymentNotes] = useState(order?.paymentNotes ?? "");
  const [transportNotes, setTransportNotes] = useState(order?.transportNotes ?? "");

  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        copy="This order draft is not in the current browser session."
        action={<ButtonLink href={role === "buyer" ? "/buyer/orders" : "/supplier/orders"}>Back to orders</ButtonLink>}
      />
    );
  }

  const available = nextStatuses(order.status).filter((status) =>
    status === "completed" ? order.receiptConfirmed : true,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl">{order.agreedTerms.crop}</h1>
          <p className="mt-2 text-muted">Local order draft. Payment and transport are arranged directly.</p>
        </div>
        <StatusChip label={orderStatusLabels[order.status]} tone={order.status} />
      </div>

      <section className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-xl">Agreed terms</h2>
        <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
          <Item label="Quantity" value={formatQuantity(order.agreedTerms.quantity, order.agreedTerms.unit)} />
          <Item label="Unit price" value={formatMoney(order.agreedTerms.unitPrice, order.agreedTerms.currency)} />
          <Item
            label="Total"
            value={formatMoney(
              order.agreedTerms.unitPrice * order.agreedTerms.quantity,
              order.agreedTerms.currency,
            )}
          />
          <Item label="Quality" value={order.agreedTerms.quality} />
          <Item label="Delivery estimate" value={order.agreedTerms.deliveryEstimate} />
          <Item label="Required date" value={formatDate(order.agreedTerms.requiredDate)} />
          <Item label="Destination" value={order.agreedTerms.deliveryLocation} />
          <Item label="Terms" value={order.agreedTerms.terms} />
        </dl>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-xl">Status history</h2>
        <ol className="mt-4 space-y-3">
          {order.history.map((event) => (
            <li key={`${event.status}-${event.at}`} className="border-l-2 border-forest pl-4">
              <p className="font-semibold">{orderStatusLabels[event.status]}</p>
              <p className="text-sm text-muted">{formatDateTime(event.at)}</p>
              {event.note ? <p className="text-sm text-muted">{event.note}</p> : null}
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          {available.map((status) => (
            <Button
              key={status}
              type="button"
              variant={status === "cancelled" ? "danger" : "primary"}
              onClick={() => updateOrderStatus(order.id, status)}
            >
              Mark {orderStatusLabels[status].toLowerCase()}
            </Button>
          ))}
          {order.status === "delivered" && !order.receiptConfirmed ? (
            <Button type="button" variant="secondary" onClick={() => confirmReceipt(order.id)}>
              Confirm receipt
            </Button>
          ) : null}
        </div>
        {order.status === "delivered" && !order.receiptConfirmed ? (
          <p className="mt-3 text-sm text-muted">Confirm receipt before the order can be completed.</p>
        ) : null}
      </section>

      <section className="space-y-4 rounded-2xl border border-line bg-surface p-5">
        <h2 className="text-xl">Payment and transport notes</h2>
        <Field label="Payment notes" htmlFor="paymentNotes">
          <Textarea
            id="paymentNotes"
            value={paymentNotes}
            onChange={(event) => setPaymentNotes(event.target.value)}
          />
        </Field>
        <Field label="Transport notes" htmlFor="transportNotes">
          <Textarea
            id="transportNotes"
            value={transportNotes}
            onChange={(event) => setTransportNotes(event.target.value)}
          />
        </Field>
        <Button type="button" onClick={() => saveOrderNotes(order.id, paymentNotes, transportNotes)}>
          Save notes
        </Button>
      </section>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
