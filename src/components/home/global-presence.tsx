'use client';

import { Globe, MapPin, Clock, FileCheck } from 'lucide-react';

const stats = [
  { icon: Globe, value: 'Global', label: 'Export supply reach' },
  { icon: MapPin, value: 'New Delhi', label: 'India operations HQ' },
  { icon: Clock, value: '< 24h', label: 'Typical RFQ reply' },
  { icon: FileCheck, value: 'EXW / CIF', label: 'Flexible Incoterms' },
];

const regions = [
  { code: 'IN', name: 'India', note: 'HQ & Domestic Hub' },
  { code: 'ME', name: 'Middle East', note: 'UAE · KSA · Oman · Qatar' },
  { code: 'SEA', name: 'Southeast Asia', note: 'Singapore · Malaysia · ID' },
  { code: 'AF', name: 'Africa', note: 'Energy & Mining Sites' },
  { code: 'EU', name: 'Europe', note: 'OEM Sourcing & Export' },
  { code: 'NA', name: 'North America', note: 'Industrial Accounts' },
];

export function GlobalPresence() {
  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-3">Global Supply · 09</p>
            <h2 className="section-title">Dispatching across industrial corridors.</h2>
            <p className="section-desc mt-4">
              Operating out of New Delhi with export documentation and freight support for domestic plants and overseas industrial buyers.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-px bg-border border border-border">
              {stats.map((s) => (
                <div key={s.label} className="bg-surface p-5">
                  <s.icon className="h-4 w-4 text-accent mb-3" />
                  <div className="text-xl font-bold tracking-[-0.02em] text-primary tabular-nums">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 border border-border bg-surface">
            <div className="px-5 py-3.5 border-b border-border bg-surface-alt flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                Regions Commonly Served
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                06 Corridors
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {regions.map((r) => (
                <div key={r.code} className="bg-surface p-5 hover:bg-surface-alt transition-colors">
                  <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-accent bg-accent-soft border border-accent-border px-1.5 py-0.5">
                    {r.code}
                  </span>
                  <h3 className="text-base font-bold text-primary mt-3">{r.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{r.note}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t border-border bg-background text-xs text-muted-foreground">
              Specify destination port, airport, or preferred Incoterms (EXW, FOB, CIF, DDP) in your RFQ for an all-in landed quote.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
