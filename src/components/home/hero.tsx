'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Search, ShieldCheck, Truck, Clock, Globe, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { homeContent } from '@/content/home';

const proofIcons = [ShieldCheck, Truck, Globe, Clock];

const capabilities = [
  { label: 'Indexed Parts', value: '93K+', sub: 'Real SKUs' },
  { label: 'Categories', value: '09', sub: 'Core lines' },
  { label: 'Sourcing', value: 'B2B', sub: 'BOM & single part' },
  { label: 'Dispatch', value: 'EXW+', sub: 'Global Incoterms' },
];

export function HomeHero() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const { hero } = homeContent;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/products?search=${encodeURIComponent(query)}` : '/products');
  }

  return (
    <section className="bg-drafting border-b border-border py-6 lg:py-8">
      <div className="container-shell">
        {/* Outer architectural frame */}
        <div className="border border-border bg-border">
          {/* Top thin specification bar */}
          <div className="bg-surface border-b border-border px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              <span className="font-semibold text-primary">Zentryo Industrial Procurement</span>
              <span className="hidden sm:inline text-border-strong">/</span>
              <span className="hidden sm:inline">Automation · Mechanical · Turbine Spares</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="tabular-nums">CAT / 2026</span>
              <span className="text-border-strong">|</span>
              <span className="text-primary font-semibold">IN → GLOBAL</span>
            </div>
          </div>

          {/* Main asymmetric hero box grid */}
          <div className="grid lg:grid-cols-12 gap-px bg-border">
            {/* LEFT 7-col Primary Statement & Search Console Box */}
            <div className="lg:col-span-7 bg-surface p-6 sm:p-9 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="section-kicker mb-5">{hero.kicker}</p>
                <h1 className="text-[clamp(2.35rem,5vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-primary max-w-[18ch] text-balance">
                  {hero.h1}
                </h1>
                <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.68] text-muted-foreground max-w-[58ch]">
                  {hero.description}
                </p>
              </div>

              {/* Integrated box search console */}
              <div className="border border-border-strong bg-background p-3 sm:p-4">
                <form onSubmit={onSubmit}>
                  <label
                    htmlFor="hero-search"
                    className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2.5"
                  >
                    <span>{hero.searchLabel}</span>
                    <span className="hidden sm:inline text-primary">{hero.searchHint}</span>
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
                      <input
                        id="hero-search"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder={hero.searchPlaceholder}
                        className="w-full h-12 pl-10 pr-4 bg-surface border border-border-strong text-sm font-medium text-primary placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-accent/15"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-dark h-12 px-6 shrink-0 whitespace-nowrap"
                    >
                      Search <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>

                <div className="mt-3 pt-3 border-t border-border flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted mr-1">
                    Quick:
                  </span>
                  {hero.quickTags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/products?search=${encodeURIComponent(tag)}`}
                      className="px-2.5 py-1 bg-surface border border-border text-[11px] font-medium text-primary hover:border-primary hover:bg-surface-alt transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Action row */}
              <div className="flex flex-wrap items-center gap-3">
                <Link href={hero.primaryCta.href} className="btn-primary h-11 px-6">
                  {hero.primaryCta.label} <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href={hero.secondaryCta.href} className="btn-outline h-11 px-6">
                  {hero.secondaryCta.label}
                </Link>
                <span className="hidden sm:inline-flex items-center gap-2 ml-auto font-mono text-[11px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 bg-[#16a34a]" aria-hidden="true" />
                  Typical reply &lt; 24 hrs
                </span>
              </div>

              {/* Bullets from copy */}
              <ul className="grid sm:grid-cols-3 gap-2 pt-4 border-t border-border">
                {hero.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* RIGHT 5-col Stacked Media + Spec Box Grid */}
            <div className="lg:col-span-5 grid grid-rows-[1fr_auto] gap-px bg-border">
              {/* Top Industrial Photo Box */}
              <div className="relative bg-surface-dark min-h-[260px] sm:min-h-[320px] lg:min-h-[340px] overflow-hidden group">
                <Image
                  src="/images/catalog/gas-turbine-hero.jpg"
                  alt="GE LM2500 industrial gas turbine engine cutaway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111316]/85 via-[#111316]/15 to-transparent" />
                {/* Top corner crisp tag */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="bg-surface-dark/90 border border-white/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    FIG 01 · Supply Ops
                  </span>
                  <span className="bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                    OEM / MRO
                  </span>
                </div>
                {/* Bottom architectural caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d5d8dd] mb-1.5">
                    Core Focus
                  </p>
                  <p className="text-lg sm:text-xl font-bold leading-snug tracking-[-0.02em] text-white max-w-sm">
                    Automation, rotating equipment, valves &amp; electrical spares.
                  </p>
                </div>
              </div>

              {/* Bottom 2x2 Architectural Spec Matrix */}
              <div className="grid grid-cols-2 gap-px bg-border">
                {capabilities.map((cap, idx) => (
                  <div
                    key={cap.label}
                    className={`p-4 sm:p-5 flex flex-col justify-between ${
                      idx === 0 ? 'bg-surface-dark text-white' : 'bg-surface text-primary'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                        idx === 0 ? 'text-[#9ba0a8]' : 'text-muted-foreground'
                      }`}
                    >
                      {cap.label}
                    </span>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <span
                        className={`text-2xl sm:text-[26px] font-extrabold tracking-[-0.03em] tabular-nums ${
                          idx === 0 ? 'text-white' : 'text-primary'
                        }`}
                      >
                        {cap.value}
                      </span>
                      <span
                        className={`text-[11px] font-medium text-right ${
                          idx === 0 ? 'text-accent' : 'text-muted-foreground'
                        }`}
                      >
                        {cap.sub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 4-column Proof Ledger Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border-t border-border">
            {hero.proofBar.map((item, idx) => {
              const Icon = proofIcons[idx] ?? ShieldCheck;
              return (
                <div
                  key={item.code}
                  className="bg-surface px-5 py-4 flex items-center gap-4 hover:bg-surface-alt transition-colors"
                >
                  <div className="w-10 h-10 border border-border bg-background flex items-center justify-center shrink-0">
                    <Icon className="h-4.5 w-4.5 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-accent">{item.code}</span>
                      <p className="text-[13px] font-bold text-primary truncate">{item.label}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{item.value}</p>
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
