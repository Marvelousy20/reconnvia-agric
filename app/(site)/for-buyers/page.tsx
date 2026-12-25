import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For buyers",
  description:
    "Source agricultural produce with structured requirements, comparable quotations and clearer order coordination.",
};

const benefits = [
  {
    title: "Structured requirements",
    copy: "Capture crop, quantity, unit, grade, destination and required date so suppliers can respond to the same brief.",
  },
  {
    title: "Comparable quotations",
    copy: "Review offered quantity, unit price, quality, delivery estimate, validity and terms side by side when units and currencies match.",
  },
  {
    title: "Supplier availability",
    copy: "See crop listings, estimated capacity and harvest windows reported by suppliers, with the date those details were last updated.",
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
              Commercial buyers use Reconnvia to organise bulk agricultural sourcing. The aim is a
              clearer requirement, comparable offers and a shared record of what was agreed.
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
        <div className="container-page grid gap-4 md:grid-cols-2">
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
