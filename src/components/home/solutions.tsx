'use client';

import Link from 'next/link';
import { ArrowUpRight, FileText, Wrench, Settings, Truck } from 'lucide-react';

const solutions = [
  {
    code: 'SOL-01',
    icon: FileText,
    title: 'Sourcing & Procurement',
    desc: 'Cross-reference matching against part numbers, drawings, nameplate tags, or multi-line plant BOMs.',
    href: '/services/supply-chain',
  },
  {
    code: 'SOL-02',
    icon: Settings,
    title: 'Automation Systems',
    desc: 'PLC racks, I/O modules, VFDs, HMIs, and field sensors for line upgrades and maintenance continuity.',
    href: '/solutions/automation-systems',
  },
  {
    code: 'SOL-03',
    icon: Wrench,
    title: 'MRO & Turnaround Supply',
    desc: 'Planned overhaul kits and urgent breakdown replenishment coordinated against outage windows.',
    href: '/services',
  },
  {
    code: 'SOL-04',
    icon: Truck,
    title: 'Export & Logistics',
    desc: 'Packing lists, commercial invoices, COO support, and freight handling to international job sites.',
    href: '/services/supply-chain',
  },
];

export function SolutionsSection() {
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">Solutions · 06</p>
            <h2 className="section-title">More than a parts catalogue.</h2>
            <p className="section-desc mt-3">
              Structured engineering and logistics support designed around how industrial buyers actually procure.
            </p>
          </div>
          <Link href="/solutions" className="btn-outline shrink-0 self-start md:self-auto">
            Explore Solutions <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 2x2 Architectural Solution Plates */}
        <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
          {solutions.map((s) => (
            <Link
              key={s.code}
              href={s.href}
              className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
            >
              <div className="px-6 py-3.5 border-b border-border bg-background flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {s.code}
                </span>
                <s.icon className="h-4 w-4 text-accent" />
              </div>
              <div className="p-6 sm:p-8 flex-1">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-primary group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-7 max-w-lg">{s.desc}</p>
              </div>
              <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary group-hover:text-accent transition-colors">
                  View scope
                </span>
                <ArrowUpRight className="h-4 w-4 text-primary group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
