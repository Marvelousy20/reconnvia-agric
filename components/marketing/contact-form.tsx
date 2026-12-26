"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { sendEnquiry } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { site } from "@/lib/config/site";
import { downloadText } from "@/lib/download";
import { contactSchema, enquiryTypeLabels, type ContactValues } from "@/lib/validation";

export function ContactForm() {
  const searchParams = useSearchParams();
  const [result, setResult] = useState<"sent" | "failed" | null>(null);
  const [pending, startTransition] = useTransition();

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      enquiryType: searchParams.get("topic") === "privacy" ? "privacy" : "",
      message: "",
      leaveBlank: "",
    },
  });

  const onSend = form.handleSubmit((values) => {
    setResult(null);
    startTransition(async () => {
      try {
        const { ok } = await sendEnquiry(values);
        if (ok) form.reset();
        setResult(ok ? "sent" : "failed");
      } catch {
        setResult("failed");
      }
    });
  });

  return (
    <form className="space-y-4" onSubmit={onSend} noValidate>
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
          {Object.entries(enquiryTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Message" htmlFor="message" error={form.formState.errors.message?.message}>
        <Textarea id="message" {...form.register("message")} />
      </Field>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="leaveBlank">Leave this field blank</label>
        <input id="leaveBlank" tabIndex={-1} autoComplete="off" {...form.register("leaveBlank")} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </Button>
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
                `Enquiry type: ${enquiryTypeLabels[values.enquiryType as keyof typeof enquiryTypeLabels]}`,
                "",
                values.message,
              ].join("\n"),
            );
          })}
        >
          Download a copy
        </Button>
      </div>
      {result === "sent" ? (
        <p className="text-sm text-forest" role="status">
          Thank you. Your enquiry has been sent, and we will reply by email.
        </p>
      ) : null}
      {result === "failed" ? (
        <p className="text-sm text-danger" role="alert">
          Your enquiry could not be sent. Please try again, or email us at{" "}
          <a href={`mailto:${site.enquiriesEmail}`} className="font-semibold underline">
            {site.enquiriesEmail}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
