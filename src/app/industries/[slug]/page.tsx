import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getIndustryBySlug, getProducts, getBrands } from '@/lib/data-service';
import { getSolutions } from '@/lib/repository';
import { PageHero } from '@/components/layout/page-hero';
import { CTASection } from '@/components/layout/cta-section';
import { productImages, getImageIndex } from '@/lib/utils';

export const revalidate = 3600;

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) return { title: 'Industry Not Found' };
  return {
    title: `${industry.name} — Industrial Components & Solutions`,
    description: industry.description,
    alternates: { canonical: `${siteConfig.url}/industries/${slug}` },
    openGraph: {
      title: `${industry.name} — Industrial Components & Solutions`,
      description: industry.description,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: industry.name }],
    },
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  if (slug === 'power-plants') redirect('/industries/power-generation');

  const [industry, productsResult, solutions, brandsList] = await Promise.all([
    getIndustryBySlug(slug),
    getProducts({ industry: slug, limit: 8 }),
    getSolutions(),
    getBrands(),
  ]);

  if (!industry) notFound();

  const relatedSolutions = solutions.filter((s) => s.industries.includes(slug));
  const industryBrands = brandsList.filter((b) => b.industries.includes(industry.name));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${siteConfig.url}/industries` },
      { '@type': 'ListItem', position: 3, name: industry.name, item: `${siteConfig.url}/industries/${slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Industry Sector"
        title={industry.name}
        description={industry.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.name },
        ]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {productsResult.total} products
            </span>
            <span className="hero-chip">{relatedSolutions.length} solutions</span>
          </>
        }
      />

      <section className="section-shell border-b border-border bg-surface">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6 pb-4 border-b border-border">
            <div>
              <p className="section-kicker mb-2">Matched Components</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-primary">
                Products for {industry.name}
              </h2>
            </div>
            {productsResult.total > 8 && (
              <Link href={`/products?industry=${slug}`} className="btn-outline">
                View All {productsResult.total} <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {productsResult.data.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
              {productsResult.data.map((product) => {
                const imgIdx = getImageIndex(product.name);
                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group bg-surface flex flex-col hover:bg-surface-alt/60 transition-colors"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-alt">
                      <Image
                        src={productImages[imgIdx]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-surface-dark text-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase">
                        {product.brand}
                      </span>
                    </div>
                    <div className="p-5 flex-1">
                      <h3 className="text-[15px] font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="font-mono text-[10px] text-muted-foreground mt-1.5">
                        SKU: {product.sku}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-2">
                        {product.shortDescription}
                      </p>
                    </div>
                    <div className="px-5 py-3 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em]">View Spec</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <h3>Explore our full catalogue</h3>
              <p>Browse all components suited for {industry.name} operations.</p>
              <Link href="/products" className="btn-primary mt-5">
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {relatedSolutions.length > 0 && (
        <section className="section-shell border-b border-border bg-background">
          <div className="container-shell">
            <p className="section-kicker mb-3">Related Solutions</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-primary mb-6">
              Solutions for {industry.name}
            </h2>
            <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
              {relatedSolutions.map((solution) => (
                <Link
                  key={solution.id}
                  href={`/solutions/${solution.slug}`}
                  className="group bg-surface p-7 hover:bg-surface-alt transition-colors flex flex-col justify-between gap-5"
                >
                  <div>
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                      {solution.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {solution.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {solution.features.slice(0, 4).map((f) => (
                        <span key={f} className="chip text-primary">
                          <CheckCircle2 className="h-3 w-3 text-accent" />
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                    Solution Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {industryBrands.length > 0 && (
        <section className="section-shell bg-surface">
          <div className="container-shell">
            <p className="section-kicker mb-3">OEM Ecosystem</p>
            <h2 className="text-2xl font-bold text-primary mb-5">Brands Serving {industry.name}</h2>
            <div className="flex flex-wrap gap-2">
              {industryBrands.map((b) => (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}`}
                  className="chip text-primary hover:border-primary hover:bg-surface-alt transition-colors"
                >
                  {b.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading={`Need ${industry.name} components?`}
        description={`Our sourcing team supports ${industry.name.toLowerCase()} facilities with verified parts and export documentation.`}
        buttons={[
          { label: 'Contact Team', href: '/contact', variant: 'primary' },
          { label: 'Submit RFQ', href: '/rfq', variant: 'secondary' },
        ]}
      />
    </>
  );
}
