import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/marketing/cta-panel";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Reconnvia is an agricultural technology business building an AI-powered platform that makes procurement easier to organise and easier to trust.",
};

export default function AboutPage() {
  return (
    <div className="container-page section-pad">
      <p className="kicker">About us</p>
      <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl">
        Agricultural procurement should be easier to organise and easier to trust.
      </h1>
      <p className="mt-5 max-w-3xl text-lg text-muted">
        Reconnvia is an agricultural technology business building an AI-powered procurement
        platform. Our mission is to connect commercial demand with agricultural supply through
        clear requirements, intelligent matching and shared order information, helping both sides
        make better-informed sourcing decisions.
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
            Reconnvia starts with a structured request, so every supplier answers the same brief
            and every quotation can be weighed on the same terms. Once an offer is accepted, both
            parties can follow the same order record. The platform is designed for international use, with configurable countries, regions,
            currencies, units and crop categories. Coverage depends on the buyers and suppliers who
            take part.
          </p>
        </article>
      </div>

      <section className="mt-12 grid gap-6 border-t border-line pt-10 lg:grid-cols-12">
        <h2 className="text-3xl lg:col-span-5">Why AI is central to Reconnvia</h2>
        <div className="space-y-4 text-muted lg:col-span-7">
          <p>
            Choosing a supplier means weighing many things at once: crop, grade, volume, distance,
            season, price and terms. That information is often scattered, and it changes with every
            harvest. AI is well suited to reading it together.
          </p>
          <p>
            We are designing Reconnvia to analyse sourcing requirements alongside supplier
            capabilities, recommend suitable matches and make quotations easier to compare. The
            purpose is to give people better evidence. Commercial decisions stay with the buyer and
            the supplier.
          </p>
        </div>
      </section>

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
          copy="Tell us what you buy or grow, and what you need from a procurement platform."
          primaryHref="/contact"
          primaryLabel="Contact us"
        />
      </div>
    </div>
  );
}
