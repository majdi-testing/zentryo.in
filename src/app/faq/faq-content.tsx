'use client';

import { useState, useEffect } from 'react';
import { Search, HelpCircle } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { getFAQs } from '@/lib/repository';
import type { FAQ } from '@/types';
import { CTASection } from '@/components/layout/cta-section';

export function FAQContent() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getFAQs().then(setFaqs);
  }, []);

  const categories = [...new Set(faqs.map((f) => f.category))];
  const filtered = search
    ? faqs.filter(
        (f) =>
          f.question.toLowerCase().includes(search.toLowerCase()) ||
          f.answer.toLowerCase().includes(search.toLowerCase())
      )
    : faqs;

  return (
    <>
      <PageHero
        eyebrow="Help Desk"
        title="Frequently asked questions"
        description="Straight answers covering part sourcing, OEM verification, quoting, international shipping, and documentation."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        meta={
          <span className="hero-chip hero-chip-strong hero-chip-mono">
            {faqs.length} answers
          </span>
        }
      >
        <div className="relative max-w-xl">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g. shipping, OEM, RFQ)..."
            className="field-control pl-10"
          />
        </div>
      </PageHero>

      <section className="section-shell">
        <div className="container-shell">
          {search && (
            <p className="font-mono text-xs text-muted-foreground mb-5">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''} for “{search}”
            </p>
          )}

          {filtered.length > 0 ? (
            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {categories.map((category) => {
                const catFaqs = filtered.filter((f) => f.category === category);
                if (catFaqs.length === 0) return null;
                return (
                  <div key={category} className="data-panel">
                    <div className="data-panel-head">
                      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary flex items-center gap-2">
                        <HelpCircle className="h-3.5 w-3.5 text-accent" />
                        {category}
                      </h2>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {catFaqs.length}
                      </span>
                    </div>
                    <div className="px-5">
                      <Accordion type="single" collapsible>
                        {catFaqs.map((faq) => (
                          <AccordionItem key={faq.id} value={faq.id}>
                            <AccordionTrigger className="text-sm text-primary">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground leading-7">
                              {faq.answer}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <HelpCircle className="h-10 w-10 text-muted mx-auto" />
              <h3>No matching questions</h3>
              <p>Try a different keyword or reach out directly to our desk.</p>
              <button type="button" onClick={() => setSearch('')} className="btn-outline mt-5">
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      <CTASection
        heading="Still have questions?"
        description="Contact our team directly with your part number or commercial inquiry."
      />
    </>
  );
}
