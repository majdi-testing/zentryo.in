import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { MetricStrip } from '@/components/layout/metric-strip';
import { CTASection } from '@/components/layout/cta-section';
import { getBrands, getCatalogStats } from '@/lib/catalog/db';
import { siteConfig } from '@/config/site';

import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const stats = getCatalogStats();
  return buildPageMetadata({
    title: `Industrial & Gas Turbine Brands Directory — ${stats.brandCount.toLocaleString('en-US')} OEMs`,
    description: `Browse ${stats.brandCount.toLocaleString('en-US')} OEM and aftermarket manufacturers at ${siteConfig.name}: GE, Siemens, Pratt & Whitney, Flender, ABB, Honeywell, Woodward, Bently Nevada, SKF, and more.`,
    path: '/brands',
    keywords: [
      'GE spare parts supplier',
      'Siemens gas turbine parts supplier',
      'Pratt and Whitney turbine spares',
      'Bently Nevada vibration probes distributor',
      'Woodward governor spare parts',
      'ABB Honeywell SKF industrial parts India',
    ],
  });
}

export default function BrandsPage() {
  const stats = getCatalogStats();
  const brands = getBrands();
  const top = brands.slice(0, 120);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Brands', path: '/brands' },
      ]),
      collectionPageSchema({
        name: 'Industrial & Gas Turbine Brands Directory',
        description: `Supported OEM and aftermarket manufacturers at ${siteConfig.name}.`,
        path: '/brands',
        items: top.slice(0, 30).map((b) => ({ name: b.name, url: `/brands/${b.slug}` })),
      }),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PageHero
        eyebrow="Manufacturer Directory"
        title="Brands we supply"
        description="Explore OEM and aftermarket manufacturers across gas turbines, rotating equipment, automation, instrumentation, and flow control."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Brands' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {stats.brandCount.toLocaleString('en-US')} manufacturers
            </span>
            <span className="hero-chip hero-chip-mono">
              {stats.productCount.toLocaleString('en-US')} parts
            </span>
          </>
        }
      />

      <section className="py-8 border-b border-border bg-surface">
        <div className="container-shell">
          <MetricStrip
            metrics={[
              { value: stats.brandCount.toLocaleString('en-US'), label: 'Manufacturers', note: 'Active in catalogue' },
              { value: stats.productCount.toLocaleString('en-US'), label: 'Indexed Parts', note: 'Searchable by SKU' },
              { value: String(stats.categoryCount), label: 'Categories', note: 'Unified taxonomy' },
              { value: 'OEM / Eq.', label: 'Sourcing Scope', note: 'Global export desk' },
            ]}
          />
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border">
            {top.map((brand, idx) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
              >
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="w-10 h-10 bg-surface-dark text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {brand.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-primary group-hover:text-accent transition-colors truncate">
                    {brand.name}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground mt-1 truncate">
                    {brand.group}
                  </p>
                </div>
                <div className="px-5 py-3 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors font-mono text-[10px] font-semibold uppercase">
                  <span className="tabular-nums">{brand.count.toLocaleString('en-US')} parts</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
          {brands.length > top.length && (
            <p className="mt-6 text-center font-mono text-xs text-muted-foreground">
              Showing top {top.length} of {brands.length.toLocaleString('en-US')} manufacturers. Search any brand in the header or /products page.
            </p>
          )}
        </div>
      </section>

      <CTASection
        heading="Need a brand not listed above?"
        description="Send us the OEM name and part number — our global sourcing network covers hundreds of additional industrial makers."
        buttons={[
          { label: 'Submit RFQ', href: '/rfq', variant: 'primary' },
          { label: 'Browse Products', href: '/products', variant: 'secondary' },
        ]}
      />
    </>
  );
}
