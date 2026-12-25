"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { availabilityLabels, categoryLabels, unitLabels } from "@/lib/domain/catalog";
import { cropCategories, units } from "@/lib/domain/types";
import { formatDateTime, formatQuantity } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";
import { listingSchema, type ListingOutput, type ListingValues } from "@/lib/validation";

export default function SupplierListingsPage() {
  const { listings, saveListing, removeListing, supplierProfile } = useWorkspace();
  const form = useForm<ListingValues, unknown, ListingOutput>({
    resolver: zodResolver(listingSchema),
    defaultValues: {
      crop: "",
      category: "grains",
      estimatedQuantity: 0,
      unit: "tonne",
      availability: "available",
      harvestStart: "",
      harvestEnd: "",
      grade: "",
      notes: "",
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Crop listings</h1>
        <p className="mt-2 text-muted">
          Record estimated capacity and harvest windows. These figures are not guaranteed stock.
        </p>
      </div>
      {!supplierProfile ? (
        <EmptyState
          title="Save a profile first"
          copy="A supplier profile is needed before crop listings can be attached to a business."
        />
      ) : (
        <form
          className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2"
          onSubmit={form.handleSubmit((values) => {
            saveListing(values);
            form.reset();
          })}
        >
          <Field label="Crop" htmlFor="crop" error={form.formState.errors.crop?.message}>
            <Input id="crop" {...form.register("crop")} />
          </Field>
          <Field label="Category" htmlFor="category">
            <Select id="category" {...form.register("category")}>
              {cropCategories.map((category) => (
                <option key={category} value={category}>
                  {categoryLabels[category]}
                </option>
              ))}
            </Select>
          </Field>
          <Field
            label="Estimated quantity"
            htmlFor="estimatedQuantity"
            error={form.formState.errors.estimatedQuantity?.message}
          >
            <Input id="estimatedQuantity" type="number" step="0.01" {...form.register("estimatedQuantity")} />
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
          <Field label="Availability" htmlFor="availability">
            <Select id="availability" {...form.register("availability")}>
              {Object.entries(availabilityLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Grade" htmlFor="grade">
            <Input id="grade" {...form.register("grade")} />
          </Field>
          <Field label="Harvest start" htmlFor="harvestStart">
            <Input id="harvestStart" type="date" {...form.register("harvestStart")} />
          </Field>
          <Field label="Harvest end" htmlFor="harvestEnd">
            <Input id="harvestEnd" type="date" {...form.register("harvestEnd")} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Notes" htmlFor="notes">
              <Textarea id="notes" {...form.register("notes")} />
            </Field>
          </div>
          <div className="md:col-span-2">
            <Button type="submit">Save listing</Button>
          </div>
        </form>
      )}
      {listings.length === 0 ? (
        <EmptyState title="No crop listings" copy="Add a crop, estimated quantity and availability." />
      ) : (
        <div className="grid gap-4">
          {listings.map((listing) => (
            <article key={listing.id} className="rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl">{listing.crop}</h2>
                  <p className="tabular mt-1 text-sm text-muted">
                    {formatQuantity(listing.estimatedQuantity, listing.unit)} ·{" "}
                    {availabilityLabels[listing.availability]}
                  </p>
                  <p className="mt-1 text-sm text-muted">Updated {formatDateTime(listing.updatedAt)}</p>
                </div>
                <Button type="button" variant="secondary" onClick={() => removeListing(listing.id)}>
                  Remove
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
