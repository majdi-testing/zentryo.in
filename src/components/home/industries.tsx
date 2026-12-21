'use client';

import Link from 'next/link';
import { ArrowUpRight, Factory, Fuel, Ship, Zap, FlaskConical, Hammer } from 'lucide-react';

const industries = [
  { code: 'SEC-01', icon: Zap, name: 'Power Generation', desc: 'Gas & steam turbine spares, control systems, and auxiliary plant components.', slug: 'power-generation' },
  { code: 'SEC-02', icon: Fuel, name: 'Oil & Gas', desc: 'High-pressure valves, instrumentation, seals, and upstream/downstream spares.', slug: 'oil-gas' },
  { code: 'SEC-03', icon: Ship, name: 'Marine & Offshore', desc: 'Corrosion-resistant hardware, pumps, bearings, and engine-room spares.', slug: 'marine' },
  { code: 'SEC-04', icon: Factory, name: 'Manufacturing', desc: 'PLC/HMI modules, sensors, drives, pneumatics, and line MRO essentials.', slug: 'manufacturing' },
  { code: 'SEC-05', icon: FlaskConical, name: 'Chemical & Process', desc: 'Flow control, process transmitters, manifolds, and specialty alloy fittings.', slug: 'chemical' },
  { code: 'SEC-06', icon: Hammer, name: 'Mining & Metals', desc: 'Heavy-duty bearings, couplings, gear assemblies, and filtration hardware.', slug: 'mining' },
];

export function IndustriesSection() {
  return (
    <section className="bg-drafting-dark text-white border-b border-border-dark py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border-dark">
          <div>
            <p className="section-kicker-dark mb-3">Sectors Served · 04</p>
            <h2 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Engineered for harsh operating plants.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a1a6af] max-w-2xl leading-relaxed">
              Supporting procurement and maintenance teams in continuous-duty industries where spec accuracy matters.
            </p>
          </div>
          <Link href="/industries" className="btn-outline-dark shrink-0 self-start md:self-auto">
            All Industries <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3x2 Dark Hairline Box Matrix */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border-dark border border-border-dark">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group bg-surface-dark-alt p-6 sm:p-7 flex flex-col justify-between gap-8 border-t-2 border-t-transparent hover:border-t-accent hover:bg-[#1d2128] transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#7c818a]">
                  {ind.code}
                </span>
                <ind.icon className="h-5 w-5 text-accent" />
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-[-0.015em] text-white group-hover:text-white transition-colors">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm text-[#9ca1aa] leading-relaxed">{ind.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d5d8dd] group-hover:text-accent transition-colors">
                  View sector <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
