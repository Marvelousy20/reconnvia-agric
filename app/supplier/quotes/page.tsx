"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { quoteStatusLabels } from "@/lib/domain/catalog";
import { formatMoney, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function SupplierQuotesPage() {
  const { quotes, requests } = useWorkspace();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Quotations</h1>
      {quotes.length === 0 ? (
        <EmptyState
          title="No quotations saved"
          copy="Open a relevant request and save a quotation with quantity, price and terms."
        />
      ) : (
        <div className="grid gap-4">
          {quotes.map((quote) => {
            const request = requests.find((item) => item.id === quote.requestId);
            return (
              <article key={quote.id} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl">{request?.crop ?? "Request"}</h2>
                  <StatusChip label={quoteStatusLabels[quote.status]} tone={quote.status} />
                </div>
                <p className="tabular mt-2 text-sm text-muted">
                  {formatQuantity(quote.offeredQuantity, quote.unit)} ·{" "}
                  {formatMoney(quote.unitPrice, quote.currency)} per {quote.unit}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
