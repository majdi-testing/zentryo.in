import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getCatalogStats, getPartIndex } from '@/lib/catalog/db';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'A–Z Part Number Index',
  description: `Alphabetical A–Z index of gas turbine and industrial spare part numbers supplied by ${siteConfig.name}.`,
  alternates: { canonical: `${siteConfig.url}/part-numbers` },
};

export default function PartNumbersPage() {
  const stats = getCatalogStats();
  const groups = getPartIndex(24);

  return (
    <>
      <PageHero
        eyebrow="Catalogue Index"
        title="A–Z Part Number Index"
        description={`Fast alphabetical directory spanning ${stats.productCount.toLocaleString('en-US')} indexed gas turbine and industrial part numbers. Use /products search for full-text lookup across the entire database.`}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Part Numbers' },
        ]}
        meta={
          <span className="hero-chip hero-chip-strong hero-chip-mono">
            {stats.productCount.toLocaleString('en-US')} parts
          </span>
        }
      />

      <section className="section-shell">
        <div className="container-shell space-y-10">
          <nav aria-label="Part number groups" className="flex flex-wrap gap-1.5">
            {groups.map((g) => (
              <a
                key={g.key}
                href={`#group-${g.key}`}
                className="px-3 py-1.5 border border-border bg-surface hover:bg-primary hover:text-white hover:border-primary font-mono text-xs font-semibold text-primary transition-colors"
              >
                {g.key}
              </a>
            ))}
          </nav>

          <div className="space-y-8">
            {groups.map((group) => (
              <section key={group.key} id={`group-${group.key}`} className="scroll-mt-32">
                <div className="mb-3 pb-2 border-b-2 border-primary flex items-center justify-between">
                  <h2 className="font-mono text-xl font-bold text-primary">{group.key}</h2>
                  <Link
                    href={`/products?search=${encodeURIComponent(group.key === '0-9' ? '' : group.key)}`}
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
                  >
                    Search all {group.key} →
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border">
                  {group.products.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="group bg-surface px-4 py-3 flex items-center justify-between gap-3 hover:bg-surface-alt transition-colors"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-mono text-xs font-bold text-primary group-hover:text-accent">
                          {p.partNumber}
                        </span>
                        <span className="block truncate text-[10px] text-muted-foreground mt-0.5">
                          {p.brand} · {p.type}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-accent shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
