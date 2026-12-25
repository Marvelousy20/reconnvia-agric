"use client";

import { useParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { availabilityLabels, supplierTypeLabels, verificationLabels } from "@/lib/domain/catalog";
import { formatDate, formatDateTime, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerSupplierDetailPage() {
  const params = useParams<{ id: string }>();
  const { supplierProfile, listings } = useWorkspace();

  if (!supplierProfile || supplierProfile.id !== params.id) {
    return (
      <EmptyState
        title="Supplier not found"
        copy="This supplier profile is not in the current browser session."
        action={<ButtonLink href="/buyer/suppliers">Back to suppliers</ButtonLink>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">{supplierProfile.businessName}</h1>
        <p className="mt-2 text-muted">
          {supplierProfile.region}, {supplierProfile.country} ·{" "}
          {supplierTypeLabels[supplierProfile.supplierType]}
        </p>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5">
        <p className="text-sm text-muted">Verification</p>
        <p className="mt-1 font-semibold">{verificationLabels[supplierProfile.verification]}</p>
        {supplierProfile.verificationScope ? (
          <p className="mt-2 text-sm text-muted">
            Scope: {supplierProfile.verificationScope}. Reviewed by {supplierProfile.verificationReviewer}{" "}
            on {formatDate(supplierProfile.verificationDate ?? "")}.
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted">No independent review has been recorded.</p>
        )}
        <p className="mt-3 text-sm text-muted">Last updated {formatDateTime(supplierProfile.updatedAt)}</p>
      </div>
      <div className="space-y-3">
        <h2 className="text-2xl">Crop listings</h2>
        {listings.length === 0 ? (
          <EmptyState title="No crop listings" copy="This supplier has not saved a crop listing yet." />
        ) : (
          listings.map((listing) => (
            <article key={listing.id} className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="text-lg">{listing.crop}</h3>
              <p className="tabular mt-2 text-sm">
                {formatQuantity(listing.estimatedQuantity, listing.unit)} ·{" "}
                {availabilityLabels[listing.availability]}
              </p>
              {listing.harvestStart || listing.harvestEnd ? (
                <p className="mt-2 text-sm text-muted">
                  Harvest window {formatDate(listing.harvestStart ?? "")} – {formatDate(listing.harvestEnd ?? "")}
                </p>
              ) : null}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
