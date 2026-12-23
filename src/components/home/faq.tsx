'use client';

import Link from 'next/link';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { homeContent } from '@/content/home';

export function FAQSection() {
  const { faq } = homeContent;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="section-kicker mb-3">{faq.kicker}</p>
            <h2 className="section-title">{faq.title}</h2>
            <p className="section-desc mt-3">{faq.description}</p>
            <Link href={faq.ctaHref} className="btn-outline mt-6">
              {faq.ctaLabel} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-8 border border-border bg-surface divide-y divide-border">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.question} className={isOpen ? 'border-l-2 border-l-accent' : ''}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-surface-alt/60 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-[11px] font-semibold text-accent shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] font-bold text-primary">{item.question}</span>
                    </div>
                    <span className="w-8 h-8 border border-border bg-background flex items-center justify-center shrink-0 text-primary">
                      {isOpen ? <Minus className="h-3.5 w-3.5 text-accent" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pl-[3.65rem] text-sm text-muted-foreground leading-7 max-w-3xl">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
