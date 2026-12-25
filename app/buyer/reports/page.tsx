"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { formatDateTime } from "@/lib/format";
import { useWorkspace } from "@/lib/storage/workspace";
import { reportSchema, type ReportValues } from "@/lib/validation";

export default function BuyerReportsPage() {
  const { reports, orders, saveReport } = useWorkspace();
  const form = useForm<ReportValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: { subject: "", details: "", relatedOrderId: "" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Issue reports</h1>
        <p className="mt-2 text-muted">Save a local draft of an issue for follow-up.</p>
      </div>
      <form
        className="space-y-4 rounded-2xl border border-line bg-surface p-5"
        onSubmit={form.handleSubmit((values) => {
          saveReport(values);
          form.reset();
        })}
      >
        <Field label="Subject" htmlFor="subject" error={form.formState.errors.subject?.message}>
          <Input id="subject" {...form.register("subject")} />
        </Field>
        <Field label="Related order" htmlFor="relatedOrderId">
          <Select id="relatedOrderId" {...form.register("relatedOrderId")}>
            <option value="">None</option>
            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                {order.agreedTerms.crop}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Details" htmlFor="details" error={form.formState.errors.details?.message}>
          <Textarea id="details" {...form.register("details")} />
        </Field>
        <Button type="submit">Save report</Button>
      </form>
      <div className="space-y-3">
        {reports.map((report) => (
          <article key={report.id} className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-lg">{report.subject}</h2>
            <p className="mt-2 text-sm text-muted">{report.details}</p>
            <p className="mt-2 text-xs text-muted">{formatDateTime(report.createdAt)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
