import React from "react";
import Link from "next/link";
import { Cpu, Droplets, Layers, Shield } from "lucide-react";

const TECH_SPECS = [
  {
    title: "4-Way Kinetic Compression",
    description:
      "210 GSM nylon-elastane weave calibrated for targeted muscle stabilization without restricting scapular or hip mobility.",
    icon: Layers,
  },
  {
    title: "Hydrophobic Moisture Transfer",
    description:
      "Micro-channel yarns pull sweat away from the skin surface for rapid evaporation during peak sets.",
    icon: Droplets,
  },
  {
    title: "Flatlock Anti-Chafe Seams",
    description:
      "Low-profile reinforced stitching eliminates friction under heavy barbell knurling and high-rep conditioning.",
    icon: Shield,
  },
  {
    title: "Laser-Zoned Ventilation",
    description:
      "Precision airflow panels mapped along high-heat zones keep core temperature regulated.",
    icon: Cpu,
  },
];

export default function TechnologyPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <span aria-hidden="true" className="mb-3 block h-[2px] w-7 bg-gym-red" />
      <h1 className="font-display-italic text-4xl text-gym-white sm:text-5xl">
        FABRIC TECHNOLOGY
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-gym-muted sm:text-base">
        Every GYMARK garment is built around measurable performance textiles.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {TECH_SPECS.map((spec) => {
          const Icon = spec.icon;
          return (
            <div
              key={spec.title}
              className="rounded-lg border border-white/10 bg-gym-surface p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gym-red/15 text-gym-red">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display-italic mt-4 text-2xl text-gym-white">
                {spec.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gym-muted">
                {spec.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <Link
          href="/shop"
          className="inline-flex rounded-md bg-gym-red px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-gym-red-dark"
        >
          Explore Performance Gear
        </Link>
      </div>
    </div>
  );
}

