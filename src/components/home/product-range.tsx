'use client';

import Link from 'next/link';
import { ArrowUpRight, Wrench, Cpu, Gauge, Cog, Droplets, Zap, Fan, Factory } from 'lucide-react';

const ranges = [
  { code: 'RNG-01', icon: Cpu, title: 'Automation & Controls', desc: 'PLC modules, HMI panels, drives, industrial sensors, and control cabinet hardware.', href: '/products/automation' },
  { code: 'RNG-02', icon: Cog, title: 'Bearings & Driveline', desc: 'Ball, roller, mounted bearings, precision couplings, gears, and transmission parts.', href: '/products/bearings' },
  { code: 'RNG-03', icon: Gauge, title: 'Valves & Flow Control', desc: 'Gate, globe, ball, butterfly, check, control, and pressure-relief valves.', href: '/products/valves' },
  { code: 'RNG-04', icon: Fan, title: 'Turbine & Rotating Parts', desc: 'Gas & steam turbine spares, fuel nozzles, mechanical seals, and auxiliary kits.', href: '/products/gas-turbine-parts' },
  { code: 'RNG-05', icon: Droplets, title: 'Hydraulics & Pneumatics', desc: 'Pumps, cylinders, manifolds, FRL units, solenoids, and high-pressure fittings.', href: '/products/hydraulics-pneumatics' },
  { code: 'RNG-06', icon: Zap, title: 'Electrical Components', desc: 'Switchgear, protection relays, transformers, connectors, and wiring hardware.', href: '/products/electrical' },
  { code: 'RNG-07', icon: Wrench, title: 'MRO & OEM Spares', desc: 'Scheduled maintenance consumables and hard-to-find plant replacement items.', href: '/products' },
  { code: 'RNG-08', icon: Factory, title: 'Sector-Matched Supply', desc: 'Tailored sourcing desks for power, oil & gas, marine, chemical, and mining.', href: '/industries' },
];

export function ProductRange() {
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="border border-border bg-border grid lg:grid-cols-12 gap-px">
          {/* Left Dark Anchor Box */}
          <div className="lg:col-span-4 bg-surface-dark text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <p className="section-kicker-dark mb-4">Supply Scope · 02</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
                One desk for critical plant parts.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#a9aeb7]">
                From a single emergency replacement to a consolidated project BOM, we source across mechanical, electrical, instrumentation, and rotating equipment lines.
              </p>
            </div>
            <div className="space-y-2.5 pt-6 border-t border-border-dark">
              <Link href="/products" className="btn-primary w-full justify-between">
                <span>Full Product Catalogue</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/rfq" className="btn-outline-dark w-full justify-between">
                <span>Send BOM / Requirement</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right 2x4 Hairline Capability Matrix */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-border">
            {ranges.map((r) => (
              <Link
                key={r.code}
                href={r.href}
                className="group bg-surface p-6 flex flex-col justify-between gap-4 hover:bg-surface-alt transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
                    {r.code}
                  </span>
                  <r.icon className="h-4.5 w-4.5 text-accent" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold tracking-[-0.015em] text-primary group-hover:text-accent transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
