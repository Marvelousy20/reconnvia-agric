import type { Metadata } from "next";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { HowItWorksTabs } from "@/components/marketing/how-it-works-tabs";

export const metadata: Metadata = {
  title: "How AI-powered agricultural sourcing works",
  description:
    "See how Reconnvia is designed to take buyers from sourcing requirements to AI-assisted supplier discovery, quotation comparison and coordinated orders.",
};

export default function HowItWorksPage() {
  return (
    <div className="container-page section-pad">
      <p className="kicker">How it works</p>
      <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">
        Four steps from a clear requirement to a coordinated order.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Reconnvia is an AI-powered platform built around the way businesses buy produce. A clear
        requirement comes first. Intelligent matching and comparison are designed to narrow the
        options, and people on both sides agree the terms.
      </p>
      <div className="mt-10">
        <HowItWorksTabs />
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">What buyers prepare</h2>
          <p className="mt-3 text-muted">
            A useful request names the crop, quantity and unit, grade or specification, delivery
            location and required date. Optional target price and notes help suppliers understand
            commercial expectations without replacing a quotation.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">What suppliers prepare</h2>
          <p className="mt-3 text-muted">
            A useful profile covers the business, location, crops, estimated quantity, availability
            and harvest windows. Quotations then state offered quantity, unit price, quality,
            delivery estimate, validity and terms.
          </p>
        </article>
      </div>
      <div className="mt-12">
        <CtaPanel
          title="Start with a request or a supplier profile."
          copy="Prepare the information locally, then use it to compare offers and coordinate an order draft."
          primaryHref="/buyer/requests/new"
          primaryLabel="Prepare a sourcing request"
          secondaryHref="/supplier/profile"
          secondaryLabel="Prepare a supplier profile"
        />
      </div>
    </div>
  );
}
