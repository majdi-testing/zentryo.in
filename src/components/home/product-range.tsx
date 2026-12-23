'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { homeContent } from '@/content/home';

export function ProductRange() {
  const { intro } = homeContent;
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="border border-border bg-surface grid lg:grid-cols-12 gap-0">
          <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between gap-8">
            <div>
              <p className="section-kicker mb-4">{intro.kicker}</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-primary text-balance">
                {intro.title}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/products" className="btn-primary h-11 px-6">
                Explore Industrial Spare Parts <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/rfq" className="btn-outline h-11 px-6">
                Request a Quote
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 flex flex-col justify-center gap-5">
            {intro.description.map((para) => (
              <p key={para.slice(0, 40)} className="text-[15px] sm:text-base leading-7 text-muted-foreground">
                {para}
              </p>
            ))}
            <div className="mt-2 grid sm:grid-cols-3 gap-px bg-border border border-border">
              {[
                { label: 'OEM & Aftermarket', value: 'Multi-brand' },
                { label: 'Part-Number Based', value: 'BOM / RFQ' },
                { label: 'Supply Support', value: 'Global' },
              ].map((s) => (
                <div key={s.label} className="bg-surface-alt px-4 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{s.label}</p>
                  <p className="mt-1 text-sm font-bold text-primary">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
