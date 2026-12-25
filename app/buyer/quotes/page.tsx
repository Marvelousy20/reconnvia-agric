"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Select } from "@/components/ui/field";
import { StatusChip } from "@/components/ui/status-chip";
import { quoteStatusLabels } from "@/lib/domain/catalog";
import { formatDate, formatMoney, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

function QuoteComparison() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { requests, quotes, acceptQuote } = useWorkspace();
  const [requestId, setRequestId] = useState(searchParams.get("request") ?? requests[0]?.id ?? "");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const selectedQuotes = useMemo(
    () => quotes.filter((quote) => quote.requestId === requestId),
    [quotes, requestId],
  );

  const comparable = selectedQuotes.filter((quote) => quote.status === "submitted");
  const units = new Set(comparable.map((quote) => quote.unit));
  const currencies = new Set(comparable.map((quote) => quote.currency));
  const mismatch = units.size > 1 || currencies.size > 1;

  if (requests.length === 0) {
    return (
      <EmptyState
        title="No requests to compare"
        copy="Save a sourcing request before quotations can be compared."
        action={<ButtonLink href="/buyer/requests/new">Create request</ButtonLink>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Field label="Request" htmlFor="request">
        <Select id="request" value={requestId} onChange={(event) => setRequestId(event.target.value)}>
          {requests.map((request) => (
            <option key={request.id} value={request.id}>
              {request.crop} · {request.quantity} {request.unit}
            </option>
          ))}
        </Select>
      </Field>
      {selectedQuotes.length === 0 ? (
        <EmptyState
          title="No quotations for this request"
          copy="Quotations appear here after a supplier saves an offer in this browser session."
        />
      ) : (
        <>
          {mismatch ? (
            <p className="rounded-xl border border-clay/30 bg-clay/10 px-4 py-3 text-sm text-ink">
              These quotations use different units or currencies. Totals are shown as entered. No
              exchange rate is applied.
            </p>
          ) : null}
          <div className="grid gap-4 lg:grid-cols-2">
            {selectedQuotes.map((quote) => (
              <article key={quote.id} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl">Quotation</h2>
                  <StatusChip label={quoteStatusLabels[quote.status]} tone={quote.status} />
                </div>
                <dl className="mt-4 space-y-2 text-sm">
                  <Row label="Quantity" value={formatQuantity(quote.offeredQuantity, quote.unit)} />
                  <Row label="Unit price" value={formatMoney(quote.unitPrice, quote.currency)} />
                  <Row
                    label="Total"
                    value={formatMoney(quote.unitPrice * quote.offeredQuantity, quote.currency)}
                  />
                  <Row label="Quality" value={quote.quality} />
                  <Row label="Delivery" value={quote.deliveryEstimate} />
                  <Row label="Valid until" value={formatDate(quote.validityDate)} />
                  <Row label="Terms" value={quote.terms} />
                </dl>
                {quote.status === "submitted" ? (
                  <div className="mt-4">
                    {confirmId === quote.id ? (
                      <div className="space-y-3 rounded-xl bg-canvas p-4">
                        <p className="text-sm">
                          Accepting this quotation creates a local order draft with the agreed terms.
                          It is not a binding external transaction.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            type="button"
                            onClick={() => {
                              const order = acceptQuote(quote.id);
                              if (order) router.push(`/buyer/orders/${order.id}`);
                            }}
                          >
                            Confirm acceptance
                          </Button>
                          <Button type="button" variant="secondary" onClick={() => setConfirmId(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button type="button" onClick={() => setConfirmId(quote.id)}>
                        Accept quotation
                      </Button>
                    )}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

export default function BuyerQuotesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Quotations</h1>
        <p className="mt-2 text-muted">Compare offers for a saved request.</p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted">Loading quotations…</p>}>
        <QuoteComparison />
      </Suspense>
    </div>
  );
}
