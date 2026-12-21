'use client';

import Link from 'next/link';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    q: 'How do I request a quote?',
    a: 'Submit an RFQ on our website with the part number, brand, quantity, and delivery location. You can also email or message us on WhatsApp directly.',
  },
  {
    q: 'Can you source by part number or brand?',
    a: 'Yes. Share the manufacturer name, part/model number, or a clear nameplate photo. Our sourcing team helps confirm and locate the exact match.',
  },
  {
    q: 'Do you supply OEM and equivalent parts?',
    a: 'We can source genuine OEM components as well as vetted equivalent alternatives where suitable. State your preference in the enquiry.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we handle both domestic and international deliveries. Mention your destination country and preferred Incoterms for an accurate quote.',
  },
  {
    q: 'What details should I include in an RFQ?',
    a: 'Include part number/model, brand, required quantity, application context (if helpful), delivery location, and any mandatory certification or documentation.',
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <p className="section-kicker mb-3">FAQ · 11</p>
            <h2 className="section-title">Common questions.</h2>
            <p className="section-desc mt-3">
              Straight answers on sourcing, OEM verification, quoting, and international dispatch.
            </p>
            <Link href="/faq" className="btn-outline mt-6">
              All FAQs <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-8 border border-border bg-surface divide-y divide-border">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q} className={isOpen ? 'border-l-2 border-l-accent' : ''}>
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
                      <span className="text-[15px] font-bold text-primary">{faq.q}</span>
                    </div>
                    <span className="w-8 h-8 border border-border bg-background flex items-center justify-center shrink-0 text-primary">
                      {isOpen ? <Minus className="h-3.5 w-3.5 text-accent" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pl-[3.65rem] text-sm text-muted-foreground leading-7 max-w-3xl">
                      {faq.a}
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
