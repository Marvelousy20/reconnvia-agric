"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/field";
import { verificationLabels } from "@/lib/domain/catalog";
import { verificationLabels as labels } from "@/lib/domain/types";
import { formatDate } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";
import type { VerificationLabel } from "@/lib/domain/types";

export default function AdminVerificationPage() {
  const { supplierProfile, recordVerification } = useWorkspace();
  const [label, setLabel] = useState<VerificationLabel>("contact-checked");
  const [scope, setScope] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Verification review</h1>
        <p className="mt-2 text-muted">
          Record a check only when it has actually been performed. Scope, reviewer and date are
          stored with the label.
        </p>
      </div>
      {!supplierProfile ? (
        <EmptyState
          title="No supplier profile to review"
          copy="A saved supplier profile is required before a verification record can be added."
        />
      ) : (
        <>
          <article className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-xl">{supplierProfile.businessName}</h2>
            <p className="mt-2 text-sm">{verificationLabels[supplierProfile.verification]}</p>
            {supplierProfile.verificationDate ? (
              <p className="mt-2 text-sm text-muted">
                {supplierProfile.verificationScope} · {supplierProfile.verificationReviewer} ·{" "}
                {formatDate(supplierProfile.verificationDate)}
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted">No review has been recorded.</p>
            )}
          </article>
          <form
            className="grid gap-4 rounded-2xl border border-line bg-surface p-5"
            onSubmit={(event) => {
              event.preventDefault();
              if (!scope.trim() || !reviewer.trim()) {
                setError("Enter the review scope and reviewer name.");
                return;
              }
              recordVerification(label, scope.trim(), reviewer.trim());
              setError("");
            }}
          >
            <Field label="Verification label" htmlFor="label">
              <Select
                id="label"
                value={label}
                onChange={(event) => setLabel(event.target.value as VerificationLabel)}
              >
                {labels
                  .filter((item) => item !== "unverified")
                  .map((item) => (
                    <option key={item} value={item}>
                      {verificationLabels[item]}
                    </option>
                  ))}
              </Select>
            </Field>
            <Field label="Scope of check" htmlFor="scope">
              <Input id="scope" value={scope} onChange={(event) => setScope(event.target.value)} />
            </Field>
            <Field label="Reviewer" htmlFor="reviewer">
              <Input id="reviewer" value={reviewer} onChange={(event) => setReviewer(event.target.value)} />
            </Field>
            {error ? (
              <p className="text-sm text-danger" role="alert">
                {error}
              </p>
            ) : null}
            <Button type="submit">Record review</Button>
          </form>
        </>
      )}
    </div>
  );
}
