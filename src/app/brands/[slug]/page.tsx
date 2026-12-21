import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import {
  getBrandBySlug,
  getCategoriesForBrand,
  searchCatalog,
} from '@/lib/catalog/db';
import { PageHero } from '@/components/layout/page-hero';
import { CTASection } from '@/components/layout/cta-section';
import { getCategoryImage } from '@/lib/utils';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; category?: string }>;
}

import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from '@/lib/seo';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) {
    return buildPageMetadata({
      title: 'Brand Not Found',
      description: 'Requested manufacturer could not be found.',
      path: `/brands/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${brand.name} Spare Parts — ${brand.count.toLocaleString('en-US')} Indexed Components`,
    description: `Buy genuine OEM and equivalent ${brand.name} spare parts (${brand.count.toLocaleString('en-US')} indexed part numbers in ${brand.group}). Verify availability, condition, and global export quote from ${siteConfig.name}.`,
    path: `/brands/${brand.slug}`,
    keywords: [
      `${brand.name} spare parts`,
      `${brand.name} spare parts supplier India`,
      `buy ${brand.name} industrial parts`,
      `${brand.name} OEM replacement components`,
      `${brand.name} part number lookup`,
    ],
  });
}

export default async function BrandDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const page = Math.max(1, parseInt(sp.page || '1', 10) || 1);
  const category = (sp.category || '').trim();
  const categories = getCategoriesForBrand(brand.slug);
  const result = searchCatalog({
    brand: brand.slug,
    category: category || undefined,
    page,
    limit: 24,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Brands', path: '/brands' },
        { name: brand.name, path: `/brands/${brand.slug}` },
      ]),
      collectionPageSchema({
        name: `${brand.name} Spare Parts`,
        description: `${brand.count.toLocaleString('en-US')} indexed ${brand.name} spare parts supplied by ${siteConfig.name}.`,
        path: `/brands/${brand.slug}`,
        items: result.products.slice(0, 20).map((p) => ({
          name: `${p.brand} ${p.partNumber} ${p.type}`,
          url: `/products/${p.slug}`,
        })),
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
        eyebrow={`Manufacturer · ${brand.group}`}
        title={brand.name}
        description={`Genuine OEM and equivalent ${brand.name} spare parts across ${categories.length} categories, ready for quotation and export dispatch.`}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Brands', href: '/brands' },
          { label: brand.name },
        ]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {brand.count.toLocaleString('en-US')} parts
            </span>
            <span className="hero-chip hero-chip-mono">{categories.length} categories</span>
          </>
        }
      />

      {categories.length > 0 && (
        <section className="border-b border-border bg-surface">
          <div className="container-shell py-3.5 flex flex-wrap items-center gap-2">
            <Link
              href={`/brands/${brand.slug}`}
              className={`chip ${!category ? 'chip-dark' : 'hover:border-primary'}`}
            >
              All ({brand.count.toLocaleString('en-US')})
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/brands/${brand.slug}?category=${c.slug}`}
                className={`chip ${category === c.slug ? 'chip-accent' : 'hover:border-primary'}`}
              >
                {c.name} ({c.count.toLocaleString('en-US')})
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section-shell">
        <div className="container-shell space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border">
            {result.products.map((product) => {
              return (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="group bg-surface flex flex-col hover:bg-surface-alt/60 transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-alt">
                    <Image
                      src={getCategoryImage(product.categorySlug)}
                      alt={`${product.brand} ${product.partNumber}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 flex-1">
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">{product.type}</span>
                    <h3 className="font-mono text-sm font-bold text-primary group-hover:text-accent mt-1 truncate">
                      {product.partNumber}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                      {product.displayTitle}
                    </p>
                  </div>
                  <div className="px-4 py-2.5 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors font-mono text-[10px] font-semibold uppercase">
                    <span>View Spec</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>

          {result.totalPages > 1 && (
            <div className="border border-border bg-surface px-4 py-3 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                Page {result.page} of {result.totalPages.toLocaleString('en-US')}
              </span>
              <div className="flex gap-2">
                {result.page > 1 && (
                  <Link href={`/brands/${brand.slug}?page=${result.page - 1}${category ? `&category=${category}` : ''}`} className="btn-outline py-1.5 px-3 text-xs">
                    ← Prev
                  </Link>
                )}
                {result.page < result.totalPages && (
                  <Link href={`/brands/${brand.slug}?page=${result.page + 1}${category ? `&category=${category}` : ''}`} className="btn-dark py-1.5 px-3 text-xs">
                    Next →
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        heading={`Looking for a specific ${brand.name} part number?`}
        description="Send us the exact SKU or nameplate details and we will verify stock, condition, and pricing."
        buttons={[
          { label: 'Submit RFQ', href: '/rfq', variant: 'primary' },
          { label: 'All Brands', href: '/brands', variant: 'secondary' },
        ]}
      />
    </>
  );
}
