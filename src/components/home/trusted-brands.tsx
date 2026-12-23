'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { homeContent } from '@/content/home';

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
  const { brands: copy } = homeContent;
  return (
    <section className="bg-background border-b border-border py-10 lg:py-14">
      <div className="container-shell">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="section-kicker mb-3">{copy.kicker}</p>
            <h2 className="section-title">{copy.title}</h2>
            <p className="section-desc mt-3">{copy.description}</p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-2">
              {copy.areas.map((area) => (
                <li key={area} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground italic">{copy.note}</p>
          </div>

          <div className="lg:col-span-7 border border-border bg-border">
            <div className="bg-surface-alt px-5 py-3 flex items-center justify-between gap-3 border-b border-border">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">Manufacturers we source</p>
              <Link
                href="/brands"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:text-accent-hover transition-colors"
              >
                All brands <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-border">
              {brands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/products?search=${encodeURIComponent(brand.name)}`}
                  className="group bg-surface px-4 py-5 flex items-center justify-center text-center hover:bg-surface-dark hover:text-white transition-colors"
                >
                  <span className="text-[13px] font-bold tracking-[-0.01em] text-primary/85 group-hover:text-white transition-colors">
                    {brand.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
