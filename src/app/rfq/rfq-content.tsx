'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Send, CheckCircle2, Clock, Phone, Mail, FileText, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { siteConfig } from '@/config/site';

function RFQFormInner() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [productName, setProductName] = useState(searchParams.get('productName') || '');
  const [sku, setSku] = useState(searchParams.get('productSKU') || '');
  const [requirements, setRequirements] = useState(searchParams.get('requirements') || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRefId(`ZEN-RFQ-${Date.now().toString(36).toUpperCase()}`);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-accent-border bg-accent-soft p-10 text-center">
        <CheckCircle2 className="h-11 w-11 text-accent mx-auto mb-3" />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
          RFQ Received
        </p>
        <h3 className="text-2xl font-bold text-primary mt-2">Quote request submitted</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
          Our sales desk will review your requirement and reply with pricing, lead time, and commercial details.
        </p>
        <p className="mt-4 inline-block border border-accent-border bg-surface px-4 py-1.5 font-mono text-xs font-semibold text-primary">
          REF: {refId}
        </p>
        <div className="mt-7 flex flex-wrap gap-3 justify-center">
          <button type="button" onClick={() => setSubmitted(false)} className="btn-outline">
            Submit Another RFQ
          </button>
          <Link href="/products" className="btn-primary">
            Continue Browsing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent mb-4">
          01 · Contact Information
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rfq-name" className="field-label">Full name *</label>
            <input id="rfq-name" required placeholder="Your name" className="field-control" />
          </div>
          <div>
            <label htmlFor="rfq-email" className="field-label">Work email *</label>
            <input id="rfq-email" type="email" required placeholder="you@company.com" className="field-control" />
          </div>
          <div>
            <label htmlFor="rfq-phone" className="field-label">Phone / WhatsApp *</label>
            <input id="rfq-phone" type="tel" required placeholder="+91 ..." className="field-control" />
          </div>
          <div>
            <label htmlFor="rfq-company" className="field-label">Company name *</label>
            <input id="rfq-company" required placeholder="Your company Ltd." className="field-control" />
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-border">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent mb-4">
          02 · Product / Part Details
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="rfq-product" className="field-label">Product / Part Name *</label>
            <input
              id="rfq-product"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Industrial Bearing"
              className="field-control"
            />
          </div>
          <div>
            <label htmlFor="rfq-sku" className="field-label">SKU / MPN / Part Number</label>
            <input
              id="rfq-sku"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g., ZEN-BRG-00123"
              className="field-control font-mono"
            />
          </div>
          <div>
            <label htmlFor="rfq-qty" className="field-label">Quantity *</label>
            <input id="rfq-qty" type="number" min="1" required placeholder="10" className="field-control" />
          </div>
          <div className="flex flex-col justify-end pb-1.5">
            <Label htmlFor="urgent" className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-primary">
              <Checkbox id="urgent" />
              <span>Mark as Urgent / Breakdown</span>
            </Label>
            <p className="text-[11px] text-muted-foreground mt-1 pl-6">
              Prioritized review by our sourcing desk
            </p>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-border">
        <label htmlFor="rfq-req" className="field-label">Specifications &amp; Delivery Terms *</label>
        <textarea
          id="rfq-req"
          required
          rows={5}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Brand preference (OEM / equivalent), destination city/country, Incoterms, certification needs..."
          className="field-control"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
        <button type="submit" className="btn-primary h-11 px-7">
          <Send className="h-4 w-4" /> Submit RFQ
        </button>
        <p className="text-xs text-muted-foreground">
          Typical response within 4–24 business hours.
        </p>
      </div>
    </form>
  );
}

export function RFQContent() {
  const steps = [
    { icon: FileText, title: 'Submit Request', description: 'Send part numbers, quantities, and delivery details.' },
    { icon: CheckCircle2, title: 'Review & Source', description: 'Our desk verifies specs, stock, and lead times.' },
    { icon: Phone, title: 'Commercial Quote', description: 'Receive clear pricing, Incoterms, and options.' },
    { icon: Clock, title: 'Order & Dispatch', description: 'Inspection, packing, and tracked shipment.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Request for Quote"
        title="Submit an RFQ"
        description="Provide your part numbers, quantities, and delivery location. Our procurement desk reverts with availability and competitive commercial terms."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'RFQ' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong">Priority Desk</span>
            <span className="hero-chip hero-chip-mono">BOM / Single Part</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 border border-border bg-surface p-6 sm:p-9">
              <Suspense fallback={<div className="h-64 animate-pulse bg-surface-alt" />}>
                <RFQFormInner />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="data-panel">
                <div className="data-panel-head">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    What Happens Next
                  </h2>
                </div>
                <div className="divide-y divide-border">
                  {steps.map((step, i) => (
                    <div key={step.title} className="p-5 flex gap-3.5">
                      <span className="font-mono text-xs font-bold text-accent mt-0.5">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-primary">{step.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 leading-5">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-border-dark bg-surface-dark text-white p-6 space-y-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Urgent Shutdown?
                </p>
                <p className="text-sm text-[#c8cbd0] leading-6">
                  Reach our sales desk directly by phone or email for breakdown priority.
                </p>
                <div className="space-y-2 pt-2 border-t border-border-dark text-sm">
                  <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2.5 text-white hover:text-accent tabular-nums">
                    <Phone className="h-4 w-4 text-accent" /> {siteConfig.contact.phone}
                  </a>
                  <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2.5 text-white hover:text-accent break-all">
                    <Mail className="h-4 w-4 text-accent" /> {siteConfig.contact.email}
                  </a>
                </div>
                <Link href="/contact" className="btn-outline-dark w-full justify-between text-xs mt-2">
                  <span>Direct Contact Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
