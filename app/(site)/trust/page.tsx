import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";

export const metadata: Metadata = {
  title: "Trust & verification",
  description:
    "How Reconnvia treats supplier-reported information, verification scope, availability and buyer due diligence.",
};

export default function TrustPage() {
  return (
    <div className="container-page section-pad">
      <p className="kicker">Trust & verification</p>
      <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">
        Clear about what has been checked, and what has not.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Agricultural procurement depends on accurate information. Reconnvia is designed to show the
        difference between details a supplier reports and checks that have actually been reviewed.
      </p>

      <div className="relative mt-10 min-h-[280px] overflow-hidden rounded-[1.25rem]">
        <Image
          src="/images/grain-sacks.jpg"
          alt="Burlap grain sacks stored in an agricultural warehouse"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">Supplier-reported information</h2>
          <p className="mt-3 text-muted">
            Business details, crop listings, estimated capacity and harvest windows are provided by
            the supplier. They help buyers start a commercial conversation. They are not a guarantee
            of stock, grade or delivery.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">Independently reviewed information</h2>
          <p className="mt-3 text-muted">
            Where a review has taken place, the record should show the verification label, the scope
            of the check, the reviewer and the date. Labels include Unverified, Contact checked,
            Business/cooperative documents reviewed, and Site/reference checked.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">Availability and capacity</h2>
          <p className="mt-3 text-muted">
            Estimated quantity is a planning figure. Harvest timing can change. Buyers should confirm
            current availability, quality and logistics directly with the supplier before relying on
            a listing.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-2xl">Issues and due diligence</h2>
          <p className="mt-3 text-muted">
            Buyers remain responsible for commercial due diligence. If something looks wrong, an
            issue can be recorded for follow-up. Verification does not replace inspection, contracts
            or agreed payment and transport arrangements.
          </p>
        </article>
        <article className="rounded-2xl border border-line bg-surface p-6 md:col-span-2">
          <h2 className="text-2xl">AI and human judgement</h2>
          <p className="mt-3 max-w-3xl text-muted">
            Reconnvia is designed so that AI supports sourcing decisions and people make them. A
            recommendation should always show the reasons behind it, and should never be read as
            verification of a supplier. In the workspace today, supplier matches come from comparing
            saved request and supplier details, with each reason listed.
          </p>
        </article>
      </div>

      <div className="mt-12">
        <CtaPanel
          title="Review the limits before you rely on a listing."
          copy="Use verification scope, last-updated dates and direct confirmation with the other party."
          primaryHref="/contact"
          primaryLabel="Contact Reconnvia"
          secondaryHref="/buyer"
          secondaryLabel="Open buyer workspace"
        />
      </div>
    </div>
  );
}
