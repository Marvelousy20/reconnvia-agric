"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button, ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { currencyLabels, unitLabels } from "@/lib/domain/catalog";
import { currencies, units, type SourcingRequest } from "@/lib/domain/types";
import { formatDate, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";
import { quoteSchema, type QuoteOutput, type QuoteValues } from "@/lib/validation";

function QuoteForm({ request }: { request: SourcingRequest }) {
  const router = useRouter();
  const { saveQuote } = useWorkspace();
  const form = useForm<QuoteValues, unknown, QuoteOutput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      requestId: request.id,
      offeredQuantity: request.quantity,
      unit: request.unit,
      unitPrice: 0,
      currency: request.currency ?? "USD",
      quality: request.grade,
      deliveryEstimate: "",
      validityDate: "",
      terms: "",
    },
  });

  return (
        <form
          className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2"
          onSubmit={form.handleSubmit((values) => {
            const quote = saveQuote(values);
            if (quote) router.push("/supplier/quotes");
          })}
        >
          <input type="hidden" {...form.register("requestId")} />
          <Field
            label="Offered quantity"
            htmlFor="offeredQuantity"
            error={form.formState.errors.offeredQuantity?.message}
          >
            <Input id="offeredQuantity" type="number" step="0.01" {...form.register("offeredQuantity")} />
          </Field>
          <Field label="Unit" htmlFor="unit">
            <Select id="unit" {...form.register("unit")}>
              {units.map((unit) => (
                <option key={unit} value={unit}>
                  {unitLabels[unit]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Unit price" htmlFor="unitPrice" error={form.formState.errors.unitPrice?.message}>
            <Input id="unitPrice" type="number" step="0.01" {...form.register("unitPrice")} />
          </Field>
          <Field label="Currency" htmlFor="currency">
            <Select id="currency" {...form.register("currency")}>
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currencyLabels[currency]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Quality" htmlFor="quality" error={form.formState.errors.quality?.message}>
            <Input id="quality" {...form.register("quality")} />
          </Field>
          <Field
            label="Delivery estimate"
            htmlFor="deliveryEstimate"
            error={form.formState.errors.deliveryEstimate?.message}
          >
            <Input id="deliveryEstimate" {...form.register("deliveryEstimate")} />
          </Field>
          <Field
            label="Valid until"
            htmlFor="validityDate"
            error={form.formState.errors.validityDate?.message}
          >
            <Input id="validityDate" type="date" {...form.register("validityDate")} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Terms" htmlFor="terms" error={form.formState.errors.terms?.message}>
              <Textarea id="terms" {...form.register("terms")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Button type="submit">Save quotation</Button>
          </div>
        </form>
  );
}

export default function SupplierRequestDetailPage() {
  const params = useParams<{ id: string }>();
  const { requests, supplierProfile } = useWorkspace();
  const request = requests.find((item) => item.id === params.id);

  if (!request) {
    return (
      <EmptyState
        title="Request not found"
        copy="This request is not in the current browser session."
        action={<ButtonLink href="/supplier/requests">Back to requests</ButtonLink>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">{request.crop}</h1>
        <p className="mt-2 text-muted">
          {formatQuantity(request.quantity, request.unit)} · {request.grade} · {request.deliveryLocation} ·{" "}
          {formatDate(request.requiredDate)}
        </p>
      </div>
      {!supplierProfile ? (
        <EmptyState
          title="Save a profile first"
          copy="A supplier profile is required before a quotation can be saved."
          action={<ButtonLink href="/supplier/profile">Prepare profile</ButtonLink>}
        />
      ) : (
        <QuoteForm request={request} />
      )}
    </div>
  );
}
