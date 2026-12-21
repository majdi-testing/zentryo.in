'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Package, Cog, Gauge, Cpu, Activity, Fan, Droplets, Wind, Zap } from 'lucide-react';

export interface CategoryCard {
  slug: string;
  name: string;
  subcategories: string[];
  productCount: number;
}

const categoryMeta: Record<string, { icon: React.ElementType; image: string }> = {
  'turbine-parts': { icon: Fan, image: '/images/catalog/turbine-parts.jpg' },
  'compressor-parts': { icon: Cog, image: '/images/catalog/compressors-pumps.jpg' },
  'valves-actuators': { icon: Gauge, image: '/images/catalog/valves-actuators.jpg' },
  'automation-controls': { icon: Cpu, image: '/images/catalog/automation-lab.jpg' },
  instrumentation: { icon: Activity, image: '/images/catalog/instrumentation.jpg' },
  'electrical-motors': { icon: Zap, image: '/images/catalog/electrical-switchgear.jpg' },
  'mechanical-transmission-bearings': { icon: Cog, image: '/images/catalog/industrial-gears.jpg' },
  'seals-filters': { icon: Wind, image: '/images/catalog/seals-filters.jpg' },
  'piping-fittings': { icon: Droplets, image: '/images/catalog/piping-fittings.jpg' },
};

export function CategoriesSection({ categories }: { categories: CategoryCard[] }) {
  const featured = categories.slice(0, 2);
  const rest = categories.slice(2, 8);

  return (
    <section className="bg-surface border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">Catalogue Index · 01</p>
            <h2 className="section-title">Browse by product family.</h2>
            <p className="section-desc mt-3">
              Structured engineering categories covering automation, rotating machinery, valves, fluid power, and electrical hardware.
            </p>
          </div>
          <Link href="/categories" className="btn-outline shrink-0 self-start md:self-auto">
            All Categories ({categories.length}) <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Bento Box Grid: 2 Large Featured Top + 6 Compact Matrix Bottom */}
        <div className="border border-border bg-border space-y-px">
          {/* Top 2 Large Feature Boxes */}
          <div className="grid lg:grid-cols-2 gap-px bg-border">
            {featured.map((cat, idx) => {
              const meta = categoryMeta[cat.slug];
              const Icon = meta?.icon || Package;
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="group bg-surface grid sm:grid-cols-12 hover:bg-surface-alt transition-colors"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[220px] overflow-hidden border-b sm:border-b-0 sm:border-r border-border bg-surface-alt">
                    {meta?.image ? (
                      <Image
                        src={meta.image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="h-10 w-10 text-muted" />
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-surface-dark text-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em]">
                      CAT-0{idx + 1}
                    </span>
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-accent">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
                          {cat.productCount.toLocaleString()} items
                        </span>
                      </div>
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-primary group-hover:text-accent transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {cat.subcategories?.length
                          ? cat.subcategories.slice(0, 4).join(' · ')
                          : 'Industrial grade components & OEM replacements'}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary group-hover:text-accent transition-colors">
                        Explore category
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-primary group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom 3x2 Hairline Category Matrix */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {rest.map((cat, idx) => {
              const meta = categoryMeta[cat.slug];
              const Icon = meta?.icon || Package;
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className="group bg-surface p-5 flex flex-col justify-between gap-5 hover:bg-surface-alt transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 border border-border bg-background flex items-center justify-center text-accent shrink-0 group-hover:border-primary transition-colors">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] font-semibold text-muted-foreground tracking-[0.1em]">
                          CAT-{String(idx + 3).padStart(2, '0')}
                        </span>
                        <h3 className="text-[15px] font-bold text-primary group-hover:text-accent transition-colors truncate">
                          {cat.name}
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums shrink-0 pt-0.5">
                      {cat.productCount.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {cat.subcategories?.length
                        ? cat.subcategories.slice(0, 3).join(' · ')
                        : 'Industrial components'}
                    </p>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted shrink-0 group-hover:text-accent transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
