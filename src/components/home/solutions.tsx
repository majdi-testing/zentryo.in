'use client';

import Link from 'next/link';
import { ArrowUpRight, FileText, Search, Layers } from 'lucide-react';
import { homeContent } from '@/content/home';

const icons = [FileText, Search, Search, Layers, Search];

export function SolutionsSection() {
  const { solutions } = homeContent;
  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">{solutions.kicker}</p>
            <h2 className="section-title">{solutions.title}</h2>
            <p className="section-desc mt-3">{solutions.description}</p>
          </div>
          <Link href={solutions.ctaHref} className="btn-outline shrink-0 self-start md:self-auto">
            {solutions.ctaLabel} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-border border border-border">
          {solutions.items.map((s, i) => {
            const Icon = icons[i] ?? FileText;
            return (
              <Link
                key={s.code}
                href={s.href}
                className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
              >
                <div className="px-6 py-3.5 border-b border-border bg-background flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {s.code}
                  </span>
                  <Icon className="h-4 w-4 text-accent" />
                </div>
                <div className="p-6 sm:p-7 flex-1">
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-primary group-hover:text-accent transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-7">{s.desc}</p>
                </div>
                <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary group-hover:text-accent transition-colors">
                    Learn more
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-primary group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
