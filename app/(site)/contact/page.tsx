import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/marketing/contact-form";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Talk to us about sourcing, supplying or using Reconnvia.",
};

export default function ContactPage() {
  return (
    <div className="container-page section-pad">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker">Contact us</p>
          <h1 className="mt-3 text-4xl md:text-5xl">
            Talk to us about sourcing, supplying or using Reconnvia.
          </h1>
          <p className="mt-5 text-lg text-muted">
            Use the form to prepare an enquiry about commercial sourcing, supplier participation,
            platform use or privacy. You can save a draft in this browser session or download a
            copy for your records.
          </p>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-xl">Privacy enquiries</h2>
            <p className="mt-2 text-sm text-muted">
              For privacy questions, choose Privacy enquiry in the form. You can also open this page
              with the privacy topic already selected.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <Suspense fallback={<p className="text-sm text-muted">Loading form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
