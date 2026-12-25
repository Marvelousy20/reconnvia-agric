"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { downloadText } from "@/lib/download";
import { useWorkspace } from "@/lib/storage/workspace";
import { contactSchema, type ContactValues } from "@/lib/validation";

const enquiryTypes = [
  { value: "sourcing", label: "Sourcing produce" },
  { value: "supplying", label: "Supplying produce" },
  { value: "platform", label: "Using Reconnvia" },
  { value: "privacy", label: "Privacy enquiry" },
  { value: "other", label: "Other" },
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic");
  const { saveEnquiry } = useWorkspace();
  const [saved, setSaved] = useState<ContactValues | null>(null);

  const defaultType = useMemo(() => {
    if (topic === "privacy") return "privacy";
    return "";
  }, [topic]);

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      enquiryType: defaultType,
      message: "",
    },
  });

  const onSave = form.handleSubmit((values) => {
    saveEnquiry(values);
    setSaved(values);
  });

  return (
    <form className="space-y-4" onSubmit={onSave} noValidate>
      <Field label="Name" htmlFor="name" error={form.formState.errors.name?.message}>
        <Input id="name" autoComplete="name" {...form.register("name")} />
      </Field>
      <Field label="Business email" htmlFor="email" error={form.formState.errors.email?.message}>
        <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
      </Field>
      <Field
        label="Organisation"
        htmlFor="organisation"
        error={form.formState.errors.organisation?.message}
      >
        <Input id="organisation" autoComplete="organization" {...form.register("organisation")} />
      </Field>
      <Field
        label="Enquiry type"
        htmlFor="enquiryType"
        error={form.formState.errors.enquiryType?.message}
      >
        <Select id="enquiryType" {...form.register("enquiryType")}>
          <option value="">Select an enquiry type</option>
          {enquiryTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Message" htmlFor="message" error={form.formState.errors.message?.message}>
        <Textarea id="message" {...form.register("message")} />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Save enquiry draft</Button>
        <Button
          type="button"
          variant="secondary"
          onClick={form.handleSubmit((values) => {
            downloadText(
              "reconnvia-enquiry.txt",
              [
                `Name: ${values.name}`,
                `Business email: ${values.email}`,
                `Organisation: ${values.organisation}`,
                `Enquiry type: ${values.enquiryType}`,
                "",
                values.message,
              ].join("\n"),
            );
          })}
        >
          Download enquiry
        </Button>
      </div>
      {saved ? (
        <p className="text-sm text-forest" role="status">
          Enquiry draft saved in this browser session. Download a copy if you want to keep it.
        </p>
      ) : null}
    </form>
  );
}
