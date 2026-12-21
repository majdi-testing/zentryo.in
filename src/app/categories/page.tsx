import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Flame, Cog, Sliders, Cpu, Gauge, Zap, RotateCw, ShieldCheck, Pipette, Package } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { CTASection } from '@/components/layout/cta-section';
import { getCatalogStats, getCategories, getCategoryTypes } from '@/lib/catalog/db';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Product Categories — Gas Turbine & Industrial Parts',
  description: `Browse all product categories at ${siteConfig.name}: turbine parts, compressors, valves, automation, instrumentation, electrical, bearings, seals, and piping.`,
  alternates: { canonical: `${siteConfig.url}/categories` },
};

const iconMap: Record<string, React.ReactNode> = {
  Flame: <Flame className="h-5 w-5" />,
  Cog: <Cog className="h-5 w-5" />,
  Sliders: <Sliders className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  Gauge: <Gauge className="h-5 w-5" />,
  Zap: <Zap className="h-5 w-5" />,
  RotateCw: <RotateCw className="h-5 w-5" />,
  ShieldCheck: <ShieldCheck className="h-5 w-5" />,
  Pipette: <Pipette className="h-5 w-5" />,
};

export default function CategoriesPage() {
  const categories = getCategories();
  const stats = getCatalogStats();

  return (
    <>
      <PageHero
        eyebrow="Catalogue Taxonomy"
        title="Product categories"
        description="Unified gas turbine and industrial spare parts hierarchy across 9 core engineering families and 40+ specialized part types."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Categories' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {stats.productCount.toLocaleString('en-US')} total parts
            </span>
            <span className="hero-chip hero-chip-mono">{categories.length} families</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {categories.map((cat, idx) => {
              const subTypes = getCategoryTypes(cat.slug, 1).slice(0, 5);
              return (
                <article key={cat.slug} className="bg-surface flex flex-col justify-between">
                  <div className="p-6 flex-1">
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent">
                        {iconMap[cat.icon] || <Package className="h-5 w-5" />}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-muted-foreground tracking-[0.1em]">
                        CAT-{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <Link href={`/products?category=${cat.slug}`} className="group block">
                      <h2 className="text-xl font-bold tracking-[-0.02em] text-primary group-hover:text-accent transition-colors">
                        {cat.name}
                      </h2>
                    </Link>
                    <p className="mt-2 text-xs text-muted-foreground leading-6 line-clamp-2">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {subTypes.map((st) => (
                        <Link
                          key={st.slug}
                          href={`/products?category=${cat.slug}&type=${st.slug}`}
                          className="chip hover:border-primary hover:text-primary transition-colors"
                        >
                          {st.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="px-6 py-3.5 border-t border-border bg-background hover:bg-primary hover:text-white flex items-center justify-between transition-colors font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary"
                  >
                    <span className="tabular-nums">{cat.count.toLocaleString('en-US')} parts</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Need help identifying a category?"
        description="Search directly by part number or send your BOM to our procurement desk."
        buttons={[
          { label: 'Submit RFQ', href: '/rfq', variant: 'primary' },
          { label: 'A–Z Part Index', href: '/part-numbers', variant: 'secondary' },
        ]}
      />
    </>
  );
}
