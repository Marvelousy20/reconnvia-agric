"use client";

import { ClipboardList, Scale, Search, Truck } from "lucide-react";
import { useState } from "react";

const steps = [
  {
    icon: ClipboardList,
    title: "Share what you need",
    buyer:
      "Buyers specify crop, volume, quality and delivery needs so suppliers can respond to a clear commercial requirement.",
    supplier:
      "Suppliers maintain availability and capacity so buyers can see what can realistically be offered.",
  },
  {
    icon: Search,
    title: "Find relevant suppliers",
    buyer:
      "Matching considers crop, location and availability, helping buyers focus on suppliers who can meet the request.",
    supplier:
      "Suppliers discover relevant requests that fit their crops, region and harvest windows.",
  },
  {
    icon: Scale,
    title: "Compare and agree",
    buyer:
      "Suppliers submit prices, quality and terms. Buyers compare offers and accept the one that fits the requirement.",
    supplier:
      "A quotation sets out quantity, price, quality, delivery estimate and commercial terms for the buyer to review.",
  },
  {
    icon: Truck,
    title: "Coordinate delivery",
    buyer:
      "Both parties follow agreed milestones and confirm receipt once the produce has arrived.",
    supplier:
      "Suppliers update fulfilment as the order moves from preparation through dispatch and delivery.",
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
      <ol className="grid gap-4 md:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="relative rounded-2xl border border-line bg-surface p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-leaf">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="tabular text-sm text-muted">0{index + 1}</span>
              </div>
              <h3 className="text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{role === "buyer" ? step.buyer : step.supplier}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
