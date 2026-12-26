import { ButtonLink } from "@/components/ui/button";

const capabilities = [
  {
    title: "Intelligent supplier matching",
    copy: "Designed to connect each requirement with suppliers whose crops, capacity, location and availability fit.",
  },
  {
    title: "Requirement and capability analysis",
    copy: "Designed to read what a buyer needs against what a supplier can deliver, and to surface gaps early.",
  },
  {
    title: "Quotation comparison and recommendations",
    copy: "Designed to weigh price, quality, delivery and terms together, with the reasoning kept in view.",
  },
  {
    title: "Procurement assistance",
    copy: "Intended to help teams prepare complete specifications and move from a buying need to a clear request.",
  },
  {
    title: "Supply and sourcing intelligence",
    copy: "Planned around harvest windows and reported capacity, so purchasing decisions start from better data.",
  },
];

const requirement = ["Produce", "Quantity", "Quality", "Delivery"];
const capability = ["Crops", "Capacity", "Location", "Availability"];

export function AiProcurement() {
  return (
    <section className="section-pad border-b border-line bg-surface" aria-labelledby="ai-procurement">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="kicker">Procurement intelligence</p>
          <h2 id="ai-procurement" className="mt-2 text-3xl md:text-4xl">
            Smarter agricultural procurement, powered by AI
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Bulk sourcing depends on details that rarely sit in one place. Reconnvia is an
            AI-powered platform designed to bring them together: interpreting requirements,
            identifying suitable suppliers and making the trade-offs between offers easier to see.
          </p>
          <MatchingDiagram />
        </div>
        <div className="lg:col-span-6">
          <dl className="divide-y divide-line border-y border-line">
            {capabilities.map((item) => (
              <div key={item.title} className="py-5">
                <dt className="display text-lg text-ink">{item.title}</dt>
                <dd className="mt-1 text-muted">{item.copy}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted">
            AI informs the decision. Buyers and suppliers make it.
          </p>
          <div className="mt-5">
            <ButtonLink href="/how-it-works" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function MatchingDiagram() {
  return (
    <figure className="editorial-grain mt-8 overflow-hidden rounded-[1.25rem] bg-forest p-5 text-canvas md:p-7">
      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-6 sm:gap-10">
          <FactorList title="Buyer requirement" items={requirement} />
          <FactorList title="Supplier capability" items={capability} />
        </div>
        <svg
          viewBox="0 0 400 56"
          preserveAspectRatio="none"
          className="mt-4 h-12 w-full"
          fill="none"
          aria-hidden="true"
        >
          <path d="M90 0C90 34 200 22 200 56" stroke="#F7F6F0" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d="M310 0C310 34 200 22 200 56" stroke="#C97948" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="display rounded-xl bg-leaf px-4 py-3 text-center text-base text-ink">
          Intelligent matching
        </p>
        <figcaption className="mt-4 text-center text-sm text-canvas/80">
          Suitable suppliers, with reasons a buyer can review.
        </figcaption>
      </div>
    </figure>
  );
}

function FactorList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-leaf">{title}</p>
      <ul className="mt-3 divide-y divide-white/15 border-y border-white/15 text-sm">
        {items.map((item) => (
          <li key={item} className="border-white/15 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
