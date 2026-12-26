import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "AI-powered sourcing for commercial buyers",
  description:
    "Source agricultural produce in bulk with structured requirements, intelligent supplier matching, AI-assisted quotation comparison and clear order coordination.",
};

const benefits = [
  {
    title: "Structured requirements",
    copy: "Capture crop, quantity, unit, grade, destination and required date so suppliers can respond to the same brief.",
  },
  {
    title: "Intelligent supplier matching",
    copy: "Matching is designed to read your requirement against supplier capacity, location and availability, so your shortlist starts with businesses that fit.",
  },
  {
    title: "Clearer quotation decisions",
    copy: "Review quantity, unit price, quality, delivery, validity and terms together. AI-assisted insights are intended to bring out the differences that matter.",
  },
  {
    title: "Procurement assistance",
    copy: "Assistance is designed to help your team turn a buying need into a complete specification and spot missing details before suppliers respond.",
  },
  {
    title: "Supply availability",
    copy: "See estimated capacity and harvest windows reported by suppliers, with the date they were last updated, to plan sourcing around real seasons.",
  },
  {
    title: "Order history",
    copy: "Keep agreed terms, status changes and receipt confirmation together once a quotation is accepted.",
  },
];

export default function ForBuyersPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <p className="kicker">For buyers</p>
            <h1 className="mt-3 text-4xl md:text-6xl">Source with clarity, not guesswork.</h1>
            <p className="mt-5 text-lg text-muted">
              Reconnvia gives commercial buyers an AI-powered way to approach bulk agricultural
              sourcing: a clearer requirement, better-matched suppliers and a shared record of what
              was agreed.
            </p>
            <div className="mt-8">
              <ButtonLink href="/buyer/requests/new">Prepare a sourcing request</ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.25rem]">
            <Image
              src="/images/buyer-warehouse.jpg"
              alt="Buyer and warehouse staff reviewing bulk grain sacks in storage"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-page grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="text-2xl">{benefit.title}</h2>
              <p className="mt-3 text-muted">{benefit.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="pb-16">
        <div className="container-page">
          <CtaPanel
            title="Describe the produce your business needs."
            copy="Save a request draft with crop, volume, quality, destination and timing. You can download it for your own records."
            primaryHref="/buyer/requests/new"
            primaryLabel="Create a request"
          />
        </div>
      </section>
    </>
  );
}
