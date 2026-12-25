"use client";

import { useParams } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusChip } from "@/components/ui/status-chip";
import { RequestForm } from "@/components/workspace/request-form";
import { requestStatusLabels } from "@/lib/domain/catalog";
import { formatDate, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerRequestDetailPage() {
  const params = useParams<{ id: string }>();
  const { requests, quotes, updateRequestStatus } = useWorkspace();
  const request = requests.find((item) => item.id === params.id);
  const requestQuotes = quotes.filter((item) => item.requestId === params.id);

  if (!request) {
    return (
      <EmptyState
        title="Request not found"
        copy="This request is not in the current browser session."
        action={<ButtonLink href="/buyer/requests">Back to requests</ButtonLink>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl">{request.crop}</h1>
          <p className="mt-2 text-muted">
            {formatQuantity(request.quantity, request.unit)} · {request.grade} · required{" "}
            {formatDate(request.requiredDate)}
          </p>
        </div>
        <StatusChip label={requestStatusLabels[request.status]} tone={request.status} />
      </div>
      <div className="flex flex-wrap gap-2">
        {request.status !== "open" ? (
          <Button type="button" onClick={() => updateRequestStatus(request.id, "open")}>
            Mark open
          </Button>
        ) : null}
        {request.status === "open" ? (
          <Button type="button" variant="secondary" onClick={() => updateRequestStatus(request.id, "paused")}>
            Pause
          </Button>
        ) : null}
        {request.status !== "closed" ? (
          <Button type="button" variant="secondary" onClick={() => updateRequestStatus(request.id, "closed")}>
            Close
          </Button>
        ) : null}
        <ButtonLink href={`/buyer/quotes?request=${request.id}`} variant="secondary">
          Compare quotations
        </ButtonLink>
      </div>
      <p className="text-sm text-muted">
        {requestQuotes.length} quotation{requestQuotes.length === 1 ? "" : "s"} saved for this request.
      </p>
      <RequestForm existing={request} />
    </div>
  );
}
