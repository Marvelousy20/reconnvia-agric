"use client";

import { useId, useState } from "react";

const items = [
  {
    q: "Who can use Reconnvia?",
    a: "Reconnvia is designed for businesses that buy agricultural produce in bulk, and for the farmers, cooperatives and aggregators who supply it.",
  },
  {
    q: "How does Reconnvia use AI?",
    a: "AI is central to how Reconnvia is designed: matching buyers with suitable suppliers, analysing requirements and helping teams compare quotations. In the workspace today, supplier matches come from comparing saved request and supplier details, with the reasons shown. Buyers and suppliers always make the final decision.",
  },
  {
    q: "How do quotations work?",
    a: "A buyer describes the crop, quantity, quality, destination and required date. Relevant suppliers can respond with price, quality and commercial terms. The buyer compares comparable offers and decides whether to accept one.",
  },
  {
    q: "How is supplier information verified?",
    a: "Supplier profiles can include information reported by the supplier. Where a review has actually taken place, Reconnvia records the scope and date of that check. Verification does not guarantee stock, quality or fulfilment.",
  },
  {
    q: "Who arranges payment and transport?",
    a: "Payment and transport are agreed directly between buyer and supplier. Reconnvia does not provide checkout, escrow, wallets or logistics booking.",
  },
  {
    q: "Where can produce be sourced?",
    a: "The platform is designed for international use, with configurable countries, regions, currencies and units. Coverage depends on participating buyers and suppliers.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                {item.q}
                <span aria-hidden="true" className="text-forest">
                  {expanded ? "–" : "+"}
                </span>
              </button>
            </h3>
            {expanded ? (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="px-5 pb-5 text-muted">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
