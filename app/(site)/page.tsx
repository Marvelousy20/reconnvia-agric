import Image from "next/image";
import { AiProcurement } from "@/components/marketing/ai-procurement";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { Faq } from "@/components/marketing/faq";
import { HowItWorksTabs } from "@/components/marketing/how-it-works-tabs";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/config/site";
import { categoryExamples, categoryLabels } from "@/lib/domain/catalog";
import type { CropCategory } from "@/lib/domain/types";

const categories: { key: CropCategory; image: string; alt: string }[] = [
  {
    key: "grains",
    image: "/images/grains.jpg",
    alt: "Close view of harvested wheat grain",
  },
  {
    key: "roots-tubers",
    image: "/images/tubers-crates.jpg",
    alt: "Roots and tubers packed in commercial crates",
  },
  {
    key: "legumes",
    image: "/images/legumes-bulk.jpg",
    alt: "Bulk lentils, chickpeas and beans in sacks and trays",
  },
  {
    key: "oilseeds",
    image: "/images/oilseeds-bulk.jpg",
    alt: "Sunflower seeds, soybeans and groundnuts in open sacks",
  },
  {
    key: "fruit-vegetables",
    image: "/images/produce-crates.jpg",
    alt: "Fruit and vegetables packed in commercial crates",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-stretch gap-8 py-10 lg:grid-cols-12 lg:py-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="kicker">{site.positioning}</p>
            <h1 className="mt-4 max-w-xl text-[2.4rem] leading-[1.05] text-ink md:text-6xl lg:text-[4.25rem]">
              Better sourcing. Stronger supply chains.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/buyer/requests/new">Source agricultural produce</ButtonLink>
              <ButtonLink href="/supplier/profile" variant="secondary">
                Become a supplier
              </ButtonLink>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.25rem] lg:col-span-6">
            <Image
              src="/images/hero-packing.jpg"
              alt="Workers packing harvested vegetables into crates for commercial distribution"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-forest/85 px-4 py-3 text-canvas backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                Procurement sequence
              </p>
              <p className="mt-1 display text-lg">Request → Quote → Order</p>
            </div>
          </div>
        </div>
      </section>

      <AiProcurement />

      <section className="section-pad">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kicker">Crop categories</p>
              <h2 className="mt-2 text-3xl md:text-4xl">Scope for commercial sourcing</h2>
            </div>
            <p className="max-w-md text-sm text-muted">
              These categories describe the kinds of produce Reconnvia is designed to support. They
              are not a live stock list.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category) => (
              <article key={category.key} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative h-40">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 20vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg">{categoryLabels[category.key]}</h3>
                  <p className="mt-1 text-sm text-muted">{categoryExamples[category.key]}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="container-page grid overflow-hidden rounded-[1.25rem] lg:grid-cols-2">
          <div className="editorial-grain bg-forest px-6 py-10 text-canvas md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">For buyers</p>
            <h2 className="relative z-10 mt-3 text-3xl">Source with clarity, not guesswork.</h2>
            <ul className="relative z-10 mt-5 space-y-3 text-sm text-canvas/85">
              <li>Set crop, quantity, grade, destination and required date in one request.</li>
              <li>Weigh price, quality, delivery and commercial terms on a like-for-like basis.</li>
              <li>Keep order milestones and agreed terms in one place.</li>
            </ul>
            <div className="relative z-10 mt-6">
              <ButtonLink href="/for-buyers" variant="leaf">
                Explore buyer tools
              </ButtonLink>
            </div>
          </div>
          <div className="bg-surface px-6 py-10 md:px-10">
            <p className="kicker">For suppliers</p>
            <h2 className="mt-3 text-3xl">Turn your harvest into commercial opportunities.</h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>Prepare a supplier profile with crops, capacity and harvest windows.</li>
              <li>Respond to buyer demand with structured quotations.</li>
              <li>Share fulfilment updates as an order moves toward delivery.</li>
            </ul>
            <div className="mt-6">
              <ButtonLink href="/for-suppliers">Explore supplier tools</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <p className="kicker">How it works</p>
          <h2 className="mt-2 max-w-2xl text-3xl md:text-4xl">
            A request-led path from requirement to delivery.
          </h2>
          <div className="mt-8">
            <HowItWorksTabs />
          </div>
        </div>
      </section>

      <section className="editorial-grain bg-forest py-16 text-canvas">
        <div className="container-page relative z-10 grid items-center gap-8 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-[1.25rem]">
            <Image
              src="/images/produce-inspection.jpg"
              alt="Inspector examining grain and produce samples in an agricultural warehouse"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">Trust</p>
            <h2 className="mt-3 text-3xl md:text-4xl">Verification with a defined scope.</h2>
            <p className="mt-4 text-canvas/80">
              Reconnvia distinguishes supplier-reported information from independently reviewed
              details. Availability is treated as an estimate, not guaranteed stock. Commercial terms
              stay visible so both parties can do their own due diligence.
            </p>
            <div className="mt-6">
              <ButtonLink href="/trust" variant="leaf">
                Read the trust approach
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="kicker">FAQ</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Questions buyers and suppliers ask first.</h2>
          </div>
          <Faq />
        </div>
      </section>

      <section className="pb-16">
        <div className="container-page">
          <CtaPanel
            title="Prepare a sourcing request or supplier profile."
            copy="Start with the information a commercial conversation needs: crop, quantity, quality, location and timing."
            primaryHref="/buyer/requests/new"
            primaryLabel="Source agricultural produce"
            secondaryHref="/supplier/profile"
            secondaryLabel="Become a supplier"
          />
        </div>
      </section>
    </>
  );
}
