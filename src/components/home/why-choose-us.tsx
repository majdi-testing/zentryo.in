'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { homeContent } from '@/content/home';

export function WhyChooseUs() {
  const { whyChooseUs } = homeContent;
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="section-kicker mb-3">{whyChooseUs.kicker}</p>
            <h2 className="section-title">{whyChooseUs.title}</h2>
            <p className="section-desc mt-4">{whyChooseUs.description}</p>

            <div className="mt-8 border border-border border-l-4 border-l-accent bg-background p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                {whyChooseUs.callout.label}
              </p>
              <p className="mt-2 text-base font-bold text-primary">{whyChooseUs.callout.title}</p>
              <p className="mt-1.5 text-sm text-muted-foreground leading-6">{whyChooseUs.callout.text}</p>
              <Link
                href={whyChooseUs.callout.ctaHref}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent transition-colors"
              >
                {whyChooseUs.callout.ctaLabel} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Numbered Spec Ledger Box */}
          <div className="lg:col-span-7 border border-border bg-border space-y-px">
            {whyChooseUs.points.map((p) => (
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
