'use client';

import Link from 'next/link';
import { ShieldCheck, FileCheck, PackageSearch, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { homeContent } from '@/content/home';

const icons = [FileCheck, CheckCircle2, PackageSearch, ShieldCheck];

export function QualityAssurance() {
  const { quality } = homeContent;
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="border border-border bg-border grid lg:grid-cols-12 gap-px">
          {/* Left Dark Spec Panel */}
          <div className="lg:col-span-5 bg-surface-dark text-white p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div>
              <p className="section-kicker-dark mb-4">{quality.kicker}</p>
              <h2 className="text-3xl font-bold tracking-[-0.03em] leading-[1.08] text-white">
                {quality.title}
              </h2>
              <p className="mt-4 text-sm text-[#a9aeb7] leading-7">
                {quality.description}
              </p>
            </div>
            <div className="pt-5 border-t border-border-dark flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c818a]">Documentation</p>
                <p className="text-sm font-semibold text-white mt-0.5">On request, where applicable</p>
              </div>
              <Link
                href={quality.ctaHref}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:text-white transition-colors"
              >
                {quality.ctaLabel} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 2x2 QA Matrix */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-border">
            {quality.items.map((it, i) => {
              const Icon = icons[i] ?? CheckCircle2;
              return (
                <div key={it.code} className="bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
                      {it.code}
                    </span>
                    <Icon className="h-4.5 w-4.5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary">{it.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-6">{it.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
