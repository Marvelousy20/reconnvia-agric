import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Reconnvia is built to make agricultural procurement easier to organise and easier to trust.",
};

export default function AboutPage() {
  return (
    <div className="container-page section-pad">
      <p className="kicker">About us</p>
      <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">
        Agricultural procurement should be easier to organise and easier to trust.
      </h1>
      <p className="mt-5 max-w-3xl text-lg text-muted">
        Reconnvia is built around a simple idea: agricultural procurement should be easier to
        organise and easier to trust. Our mission is to connect commercial demand with agricultural
        supply through clear requirements, comparable offers and shared order information. We focus
        on the needs of buyers and suppliers, helping both sides make better-informed sourcing
        decisions.
      </p>

      <div className="relative mt-10 min-h-[300px] overflow-hidden rounded-[1.25rem]">
        <Image
          src="/images/cooperative-sort.jpg"
          alt="A farmer cooperative sorting maize and beans after harvest"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <article>
          <h2 className="text-3xl">The problem</h2>
          <p className="mt-4 text-muted">
            Commercial buyers often source produce through fragmented conversations. Requirements
            arrive incomplete, quotations are hard to compare, and order details live in separate
            messages. Farmers, cooperatives and aggregators face the same friction from the other
            side: demand is unclear, capacity is difficult to present, and fulfilment updates are
            easy to lose.
          </p>
        </article>
        <article>
          <h2 className="text-3xl">The approach</h2>
          <p className="mt-4 text-muted">
            Reconnvia starts with a structured request. Suppliers can respond with comparable
            quotations. Once an offer is accepted, both parties can follow the same order record.
            The platform is designed for international use, with configurable countries, regions,
            currencies, units and crop categories. Coverage depends on the buyers and suppliers who
            take part.
          </p>
        </article>
      </div>

      <article className="mt-12 rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-2xl">Commercial terms</h2>
        <p className="mt-3 max-w-3xl text-muted">
          Produce prices and commercial terms are agreed between buyer and supplier. Reconnvia does
          not publish platform subscription prices or commissions. Questions about using the
          platform can be sent through the contact page.
        </p>
      </article>

      <div className="mt-12">
        <CtaPanel
          title="Talk to us about sourcing or supplying."
          copy="Share the context of your enquiry and keep a local copy of the message."
          primaryHref="/contact"
          primaryLabel="Contact us"
        />
      </div>
    </div>
  );
}
