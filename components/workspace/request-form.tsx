"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { categoryLabels, countries, currencyLabels, unitLabels } from "@/lib/domain/catalog";
import { cropCategories, currencies, units, type SourcingRequest } from "@/lib/domain/types";
import { downloadText } from "@/lib/download";
import { useWorkspace } from "@/lib/storage/workspace";
import { requestSchema, type RequestOutput, type RequestValues } from "@/lib/validation";

export function RequestForm({ existing }: { existing?: SourcingRequest }) {
  const router = useRouter();
  const { saveRequest } = useWorkspace();
  const form = useForm<RequestValues, unknown, RequestOutput>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      crop: existing?.crop ?? "",
      category: existing?.category ?? "grains",
      quantity: existing?.quantity ?? 0,
      unit: existing?.unit ?? "tonne",
      grade: existing?.grade ?? "",
      country: existing?.country ?? "",
      region: existing?.region ?? "",
      deliveryLocation: existing?.deliveryLocation ?? "",
      requiredDate: existing?.requiredDate ?? "",
      targetPrice: existing?.targetPrice,
      currency: existing?.currency ?? "USD",
      notes: existing?.notes ?? "",
    },
  });

  const persist = (values: RequestOutput, status: SourcingRequest["status"]) => {
    const request = saveRequest({
      id: existing?.id,
      status,
      crop: values.crop,
      category: values.category,
      quantity: Number(values.quantity),
      unit: values.unit,
      grade: values.grade,
      country: values.country,
      region: values.region,
      deliveryLocation: values.deliveryLocation,
      requiredDate: values.requiredDate,
      targetPrice:
        values.targetPrice && !Number.isNaN(Number(values.targetPrice))
          ? Number(values.targetPrice)
          : undefined,
      currency: values.currency,
      notes: values.notes,
    });
    router.push(`/buyer/requests/${request.id}`);
  };

  return (
    <form className="space-y-6" noValidate>
      <section className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2">
        <h2 className="text-xl md:col-span-2">Produce requirement</h2>
        <Field label="Crop" htmlFor="crop" error={form.formState.errors.crop?.message}>
          <Input id="crop" {...form.register("crop")} />
        </Field>
        <Field label="Category" htmlFor="category" error={form.formState.errors.category?.message}>
          <Select id="category" {...form.register("category")}>
            {cropCategories.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Quantity" htmlFor="quantity" error={form.formState.errors.quantity?.message}>
          <Input id="quantity" type="number" step="0.01" {...form.register("quantity")} />
        </Field>
        <Field label="Unit" htmlFor="unit" error={form.formState.errors.unit?.message}>
          <Select id="unit" {...form.register("unit")}>
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unitLabels[unit]}
              </option>
            ))}
          </Select>
        </Field>
        <div className="md:col-span-2">
          <Field
            label="Grade or specification"
            htmlFor="grade"
            error={form.formState.errors.grade?.message}
          >
            <Input id="grade" {...form.register("grade")} />
          </Field>
        </div>
      </section>

      <section className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2">
        <h2 className="text-xl md:col-span-2">Delivery</h2>
        <Field label="Country" htmlFor="country" error={form.formState.errors.country?.message}>
          <Select id="country" {...form.register("country")}>
            <option value="">Select a country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Region" htmlFor="region" error={form.formState.errors.region?.message}>
          <Input id="region" {...form.register("region")} />
        </Field>
        <Field
          label="Delivery location"
          htmlFor="deliveryLocation"
          error={form.formState.errors.deliveryLocation?.message}
        >
          <Input id="deliveryLocation" {...form.register("deliveryLocation")} />
        </Field>
        <Field
          label="Required date"
          htmlFor="requiredDate"
          error={form.formState.errors.requiredDate?.message}
        >
          <Input id="requiredDate" type="date" {...form.register("requiredDate")} />
        </Field>
      </section>

      <section className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2">
        <h2 className="text-xl md:col-span-2">Optional commercial notes</h2>
        <Field label="Target price" htmlFor="targetPrice">
          <Input id="targetPrice" type="number" step="0.01" {...form.register("targetPrice")} />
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
        <div className="md:col-span-2">
          <Field label="Notes" htmlFor="notes">
            <Textarea id="notes" {...form.register("notes")} />
          </Field>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button type="button" variant="secondary" onClick={form.handleSubmit((values) => persist(values, "draft"))}>
          Save draft
        </Button>
        <Button type="button" onClick={form.handleSubmit((values) => persist(values, "open"))}>
          Save request
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={form.handleSubmit((values) => {
            downloadText(
              "reconnvia-request.txt",
              [
                `Crop: ${values.crop}`,
                `Category: ${values.category}`,
                `Quantity: ${values.quantity} ${values.unit}`,
                `Grade: ${values.grade}`,
                `Destination: ${values.deliveryLocation}, ${values.region}, ${values.country}`,
                `Required date: ${values.requiredDate}`,
                values.targetPrice ? `Target price: ${values.targetPrice} ${values.currency}` : "",
                values.notes ? `Notes: ${values.notes}` : "",
              ]
                .filter(Boolean)
                .join("\n"),
            );
          })}
        >
          Download request
        </Button>
      </div>
    </form>
  );
}
