"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { countries, verificationLabels } from "@/lib/domain/catalog";
import { formatDateTime } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";
import { profileSchema, type ProfileValues } from "@/lib/validation";

export default function SupplierProfilePage() {
  const { supplierProfile, saveProfile } = useWorkspace();
  const [selectedPhotos, setSelectedPhotos] = useState<string[] | null>(null);
  const photoNames = selectedPhotos ?? supplierProfile?.photoNames ?? [];
  const [saved, setSaved] = useState(false);
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      businessName: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      country: "",
      region: "",
      supplierType: "farmer",
      about: "",
    },
  });

  useEffect(() => {
    if (!supplierProfile) return;
    form.reset({
      businessName: supplierProfile.businessName,
      contactName: supplierProfile.contactName,
      contactEmail: supplierProfile.contactEmail,
      contactPhone: supplierProfile.contactPhone ?? "",
      country: supplierProfile.country,
      region: supplierProfile.region,
      supplierType: supplierProfile.supplierType,
      about: supplierProfile.about ?? "",
    });
  }, [form, supplierProfile]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Supplier profile</h1>
        <p className="mt-2 text-muted">
          Save business details locally. Verification stays unverified until a review is recorded.
        </p>
      </div>
      {supplierProfile ? (
        <p className="text-sm text-muted">
          {verificationLabels[supplierProfile.verification]} · last updated{" "}
          {formatDateTime(supplierProfile.updatedAt)}
        </p>
      ) : null}
      <form
        className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => {
          saveProfile({ ...values, photoNames });
          setSaved(true);
        })}
      >
        <Field label="Business name" htmlFor="businessName" error={form.formState.errors.businessName?.message}>
          <Input id="businessName" {...form.register("businessName")} />
        </Field>
        <Field label="Supplier type" htmlFor="supplierType">
          <Select id="supplierType" {...form.register("supplierType")}>
            <option value="farmer">Farmer</option>
            <option value="cooperative">Cooperative</option>
            <option value="aggregator">Aggregator</option>
          </Select>
        </Field>
        <Field label="Contact name" htmlFor="contactName" error={form.formState.errors.contactName?.message}>
          <Input id="contactName" {...form.register("contactName")} />
        </Field>
        <Field label="Contact email" htmlFor="contactEmail" error={form.formState.errors.contactEmail?.message}>
          <Input id="contactEmail" type="email" {...form.register("contactEmail")} />
        </Field>
        <Field label="Contact phone" htmlFor="contactPhone">
          <Input id="contactPhone" {...form.register("contactPhone")} />
        </Field>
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
        <div className="md:col-span-2">
          <Field label="About the business" htmlFor="about">
            <Textarea id="about" {...form.register("about")} />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field label="Optional photos" htmlFor="photos" hint="Photo files stay on this device as names only.">
            <Input
              id="photos"
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => {
                const names = Array.from(event.target.files ?? []).map((file) => file.name);
                setSelectedPhotos(names);
              }}
            />
          </Field>
          {photoNames.length > 0 ? (
            <p className="mt-2 text-sm text-muted">{photoNames.join(", ")}</p>
          ) : null}
        </div>
        <div className="md:col-span-2">
          <Button type="submit">Save profile</Button>
          {saved ? (
            <p className="mt-3 text-sm text-forest" role="status">
              Profile saved in this browser session.
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
