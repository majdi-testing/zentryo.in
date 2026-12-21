'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const brands = [
  { name: 'Siemens', slug: 'siemens' },
  { name: 'ABB', slug: 'abb' },
  { name: 'SKF', slug: 'skf' },
  { name: 'Bosch Rexroth', slug: 'bosch-rexroth' },
  { name: 'Schneider Electric', slug: 'schneider-electric' },
  { name: 'Honeywell', slug: 'honeywell' },
  { name: 'Emerson', slug: 'emerson' },
  { name: 'Parker', slug: 'parker' },
  { name: 'Danfoss', slug: 'danfoss' },
  { name: 'Festo', slug: 'festo' },
];

export function TrustedBrands() {
  return (
    <section className="bg-background border-b border-border py-8 lg:py-10">
      <div className="container-shell">
        <div className="border border-border bg-border grid lg:grid-cols-12 gap-px">
          {/* Header Box */}
          <div className="lg:col-span-3 bg-surface-alt p-5 flex flex-col justify-between gap-2">
            <div>
              <p className="section-kicker">OEM Reference</p>
              <p className="text-sm font-bold text-primary mt-2">Manufacturers we source</p>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:text-accent-hover transition-colors"
            >
              All brands <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 5x2 Brand Grid Box */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-5 gap-px bg-border">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/products?search=${encodeURIComponent(brand.name)}`}
                className="group bg-surface px-4 py-4 flex items-center justify-center text-center hover:bg-surface-dark hover:text-white transition-colors"
              >
                <span className="text-[13px] font-bold tracking-[-0.01em] text-primary/85 group-hover:text-white transition-colors">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
