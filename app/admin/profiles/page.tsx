"use client";

import { EmptyState } from "@/components/ui/empty-state";
import { verificationLabels } from "@/lib/domain/catalog";
import { formatDateTime } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function AdminProfilesPage() {
  const { supplierProfile } = useWorkspace();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Profiles</h1>
      {!supplierProfile ? (
        <EmptyState title="No profiles" copy="Supplier profiles appear here after they are saved in this session." />
      ) : (
        <article className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="text-xl">{supplierProfile.businessName}</h2>
          <p className="mt-2 text-sm text-muted">
            {supplierProfile.contactName} · {supplierProfile.region}, {supplierProfile.country}
          </p>
          <p className="mt-2 text-sm">{verificationLabels[supplierProfile.verification]}</p>
          <p className="mt-2 text-sm text-muted">Updated {formatDateTime(supplierProfile.updatedAt)}</p>
        </article>
      )}
    </div>
  );
}
