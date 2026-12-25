import { ButtonLink } from "@/components/ui/button";

export function CtaPanel({
  title,
  copy,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  copy: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="editorial-grain overflow-hidden rounded-[1.25rem] bg-forest px-6 py-10 text-canvas md:px-10">
      <div className="relative z-10 max-w-2xl">
        <h2 className="text-3xl md:text-4xl">{title}</h2>
        <p className="mt-3 text-base text-canvas/80">{copy}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={primaryHref} variant="leaf">
            {primaryLabel}
          </ButtonLink>
          {secondaryHref && secondaryLabel ? (
            <ButtonLink href={secondaryHref} variant="invert">
              {secondaryLabel}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
