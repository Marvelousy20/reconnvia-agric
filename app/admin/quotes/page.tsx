"use client";

import { useMemo, useState } from "react";
import { TableFilter } from "@/components/admin/table-filter";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { quoteStatusLabels } from "@/lib/domain/catalog";
import { formatMoney, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminQuotesPage() {
  const { quotes } = useWorkspace();
  const [filter, setFilter] = useState("");
  const visible = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return quotes;
    return quotes.filter((quote) =>
      [quote.quality, quote.status, quote.currency, quote.unit].join(" ").toLowerCase().includes(query),
    );
  }, [filter, quotes]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Quotations</h1>
      {quotes.length > 0 ? <TableFilter value={filter} onChange={setFilter} label="Filter quotations" /> : null}
      {quotes.length === 0 ? (
        <EmptyState title="No quotations" copy="Saved quotations will appear here." />
      ) : visible.length === 0 ? (
        <EmptyState title="No matching quotations" copy="Try a different quality, currency or status." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Quantity</th>
                <th className="px-4 py-3 font-medium">Unit price</th>
                <th className="px-4 py-3 font-medium">Quality</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((quote) => (
                <tr key={quote.id} className="border-b border-line last:border-0">
                  <td className="tabular px-4 py-3">{formatQuantity(quote.offeredQuantity, quote.unit)}</td>
                  <td className="tabular px-4 py-3">{formatMoney(quote.unitPrice, quote.currency)}</td>
                  <td className="px-4 py-3">{quote.quality}</td>
                  <td className="px-4 py-3">
                    <StatusChip label={quoteStatusLabels[quote.status]} tone={quote.status} />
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
