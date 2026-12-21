'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const points = [
  {
    num: '01',
    title: 'Verified OEM & equivalent sourcing',
    text: 'Clear sourcing channels with datasheet matching and traceability documentation aligned to your purchase specification.',
  },
  {
    num: '02',
    title: 'Cross-category consolidation',
    text: 'Combine bearings, valves, sensors, electrical, and turbine spares into one shipment and one procurement point of contact.',
  },
  {
    num: '03',
    title: 'Technical RFQ assistance',
    text: 'Share part numbers, nameplate photos, or incomplete drawings — our sales engineers help confirm exact replacements.',
  },
  {
    num: '04',
    title: 'Export-grade fulfillment',
    text: 'Industrial packing, HS documentation, packing lists, and freight coordination built for domestic and international plants.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="section-kicker mb-3">Why Zentryo · 03</p>
            <h2 className="section-title">A partner built around uptime, not hype.</h2>
            <p className="section-desc mt-4">
              Industrial procurement fails when details slip. We focus on accurate part identification, straight lead-time communication, and reliable dispatch.
            </p>

            {/* Hard-to-find callout box */}
            <div className="mt-8 border border-border border-l-4 border-l-accent bg-background p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                Obsolete / Urgent Part?
              </p>
              <p className="mt-2 text-base font-bold text-primary">
                Looking for a hard-to-source OEM reference?
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground leading-6">
                Send the manufacturer name, part code, or equipment tag. We check global stockists and direct equivalents.
              </p>
              <Link
                href="/rfq"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent transition-colors"
              >
                Open RFQ Form <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Numbered Spec Ledger Box */}
          <div className="lg:col-span-7 border border-border bg-border space-y-px">
            {points.map((p) => (
              <div
                key={p.num}
                className="bg-surface p-6 sm:p-7 grid sm:grid-cols-[72px_1fr] gap-4 hover:bg-surface-alt transition-colors"
              >
                <div className="font-mono text-2xl font-bold text-accent tracking-tight tabular-nums">
                  {p.num}
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.015em] text-primary">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-7">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
