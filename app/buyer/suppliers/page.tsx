"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/field";
import { availabilityLabels, verificationLabels } from "@/lib/domain/catalog";
import { matchSuppliers } from "@/lib/domain/matching";
import { formatDateTime, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";

export default function BuyerSuppliersPage() {
  const { supplierProfile, listings, requests } = useWorkspace();
  const [crop, setCrop] = useState("");
  const [region, setRegion] = useState("");
  const [availability, setAvailability] = useState("");
  const [capacity, setCapacity] = useState("");
  const openRequest = requests.find((item) => item.status === "open");

  const matches = useMemo(
    () =>
      matchSuppliers(openRequest, supplierProfile, listings, {
        crop,
        region,
        availability,
        minCapacity: capacity ? Number(capacity) : undefined,
      }),
    [availability, capacity, crop, listings, openRequest, region, supplierProfile],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Suppliers</h1>
        <p className="mt-2 text-muted">
          Search uses supplier records saved in this browser session. Match reasons come from those
          records, not from ranking scores.
        </p>
      </div>
      <div className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-4">
        <Field label="Crop" htmlFor="crop">
          <Input id="crop" value={crop} onChange={(event) => setCrop(event.target.value)} />
        </Field>
        <Field label="Region" htmlFor="region">
          <Input id="region" value={region} onChange={(event) => setRegion(event.target.value)} />
        </Field>
        <Field label="Availability" htmlFor="availability">
          <Select
            id="availability"
            value={availability}
            onChange={(event) => setAvailability(event.target.value)}
          >
            <option value="">Any</option>
            {Object.entries(availabilityLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Minimum capacity" htmlFor="capacity">
          <Input
            id="capacity"
            type="number"
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
          />
        </Field>
      </div>
      {matches.length === 0 ? (
        <EmptyState
          title="No supplier records match"
          copy="Supplier search stays empty until a profile and crop listing are saved in this session."
        />
      ) : (
        <div className="grid gap-4">
          {matches.map((match) => (
            <article key={match.listing.id} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl">
                    <Link href={`/buyer/suppliers/${match.profile.id}`} className="text-forest">
                      {match.profile.businessName}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {match.listing.crop} · {match.profile.region}, {match.profile.country}
                  </p>
                </div>
                <p className="text-sm text-muted">{verificationLabels[match.profile.verification]}</p>
              </div>
              <p className="tabular mt-3 text-sm">
                {formatQuantity(match.listing.estimatedQuantity, match.listing.unit)} ·{" "}
                {availabilityLabels[match.listing.availability]}
              </p>
              <p className="mt-2 text-sm text-muted">Updated {formatDateTime(match.listing.updatedAt)}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                {match.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
