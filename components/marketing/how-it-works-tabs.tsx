"use client";

import { ClipboardList, Scale, Search, Truck } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    icon: ClipboardList,
    buyer: {
      title: "Share your sourcing requirements",
      copy: "Specify the produce, quantity, quality and delivery requirements your business needs.",
    },
    supplier: {
      title: "Present what you can supply",
      copy: "Describe your crops, capacity, location and harvest windows so buyers can see what you can realistically offer.",
    },
  },
  {
    icon: Search,
    buyer: {
      title: "Discover suppliers with AI",
      copy: "Intelligent matching is designed to identify suitable suppliers based on capacity, location, availability and sourcing requirements.",
    },
    supplier: {
      title: "Reach relevant demand with AI",
      copy: "Intelligent matching is designed to bring forward buyer requirements that suit your crops, region and availability.",
    },
  },
  {
    icon: Scale,
    buyer: {
      title: "Compare offers intelligently",
      copy: "Evaluate supplier quotations, pricing, quality and commercial terms with AI-assisted insights.",
    },
    supplier: {
      title: "Quote on clear terms",
      copy: "Set out quantity, price, quality, delivery estimate and commercial terms in a format buyers can compare fairly.",
    },
  },
  {
    icon: Truck,
    buyer: {
      title: "Manage orders with confidence",
      copy: "Coordinate procurement, monitor fulfilment and maintain visibility throughout the sourcing process.",
    },
    supplier: {
      title: "Fulfil orders with confidence",
      copy: "Keep buyers informed as produce moves from preparation through dispatch to delivery.",
    },
  },
];

export function HowItWorksTabs() {
  const [role, setRole] = useState<"buyer" | "supplier">("buyer");

  return (
    <div>
      <div className="mb-8 inline-flex rounded-xl border border-line bg-surface p-1" role="tablist" aria-label="Audience">
        {(["buyer", "supplier"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={role === value}
            className={`min-h-11 rounded-lg px-4 text-sm font-semibold ${
              role === value ? "bg-forest text-white" : "text-muted"
            }`}
            onClick={() => setRole(value)}
          >
            {value === "buyer" ? "For buyers" : "For suppliers"}
          </button>
        ))}
      </div>
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const { title, copy } = step[role];
          return (
            <li key={index} className="relative rounded-2xl border border-line bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-leaf">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="tabular text-sm text-muted">0{index + 1}</span>
              </div>
              <h3 className="text-lg text-ink">{title}</h3>
              <p className="mt-2 text-sm text-muted">{copy}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
