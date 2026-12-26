import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For suppliers",
  description:
    "Present your capacity and harvest windows on an AI-powered procurement platform designed to connect suppliers with relevant commercial demand.",
};

const benefits = [
  {
    title: "Supplier profiles",
    copy: "Present the business, contact details, location and the crops you can supply, with a last-updated date.",
  },
  {
    title: "Harvest windows",
    copy: "Record estimated quantity, availability and harvest timing so buyers can judge whether a conversation is timely.",
  },
  {
    title: "Relevant buyer demand",
    copy: "Focus on requests that suit your crops and location, then respond with quantity, price, quality, delivery estimate and commercial terms.",
  },
  {
    title: "Fulfilment updates",
    copy: "Keep order status current as produce is prepared, dispatched and delivered, then confirm the agreed milestones.",
  },
];

export default function ForSuppliersPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-8 py-12 lg:grid-cols-2">
          <div>
            <p className="kicker">For suppliers</p>
            <h1 className="mt-3 text-4xl md:text-6xl">
              Turn your harvest into commercial opportunities.
            </h1>
            <p className="mt-5 text-lg text-muted">
              Farmers, cooperatives and aggregators can describe what they grow, how much they can
              supply and when. Intelligent matching is designed to bring forward the buyer
              requirements that fit.
            </p>
            <div className="mt-8">
              <ButtonLink href="/supplier/profile">Prepare a supplier profile</ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.25rem]">
            <Image
              src="/images/harvest-loading.jpg"
              alt="Farm workers loading harvested vegetable crates at the edge of a field"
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
            title="Prepare the details buyers need to assess supply."
            copy="Save a profile and crop listings locally, including estimated capacity and harvest windows."
            primaryHref="/supplier/profile"
            primaryLabel="Prepare a supplier profile"
          />
        </div>
      </section>
    </>
  );
}
