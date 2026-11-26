import React from "react";
import { Dumbbell, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const BENEFITS = [
  {
    id: "fabric",
    label: "Premium Performance Fabric",
    icon: Dumbbell,
  },
  {
    id: "shipping",
    label: "Fast & Reliable Shipping",
    icon: Truck,
  },
  {
    id: "payments",
    label: "Secure Payments",
    icon: ShieldCheck,
  },
  {
    id: "returns",
    label: "Easy Returns",
    icon: RotateCcw,
  },
];

export function BenefitsBar() {
  return (
    <section
      aria-label="Store benefits"
      className="border-y border-white/10 bg-[#0d0d0d]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-3 px-4 py-5 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:px-10 lg:py-6">
        {BENEFITS.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <div
              key={benefit.id}
              className={`flex min-w-0 flex-col items-center gap-2 rounded-md border border-white/10 bg-white/[0.02] p-3 text-center sm:flex-row sm:items-center sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:px-3 sm:text-left lg:px-4 ${
                index > 0 ? "lg:border-l lg:border-white/10" : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gym-red/10 text-gym-red">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="min-w-0 text-[11px] font-semibold uppercase leading-snug tracking-[0.05em] text-gym-white/90 sm:text-xs sm:tracking-[0.08em]">
                {benefit.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

