'use client';

import { Mail, SearchCheck, FileText, Package } from 'lucide-react';

const steps = [
  { icon: Mail, step: '01', title: 'Share Requirement', desc: 'Send part numbers, OEM brand, nameplate photos, or a BOM via RFQ, email, or WhatsApp.' },
  { icon: SearchCheck, step: '02', title: 'Verify & Source', desc: 'Our team confirms part compatibility, stock availability, and genuine sourcing routes.' },
  { icon: FileText, step: '03', title: 'Commercial Quote', desc: 'Receive a clear quotation detailing unit price, lead time, Incoterms, and documents.' },
  { icon: Package, step: '04', title: 'Inspect & Dispatch', desc: 'Pre-dispatch quantity checks, protective industrial packing, and tracked global shipping.' },
];

export function OurProcess() {
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">Workflow · 07</p>
            <h2 className="section-title">How procurement runs with us.</h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            04-Step Controlled Process
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
          {steps.map((s) => (
            <div
              key={s.step}
              className="group bg-surface p-6 sm:p-7 border-t-2 border-t-transparent hover:border-t-accent transition-colors flex flex-col justify-between gap-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-primary tabular-nums group-hover:text-accent transition-colors">
                  {s.step}
                </span>
                <span className="w-10 h-10 border border-border bg-background flex items-center justify-center">
                  <s.icon className="h-4.5 w-4.5 text-primary group-hover:text-accent transition-colors" />
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold tracking-[-0.015em] text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-6">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
