import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PageHero } from '@/components/layout/page-hero';
import { getSolutions, getSolutionBySlug } from '@/lib/repository';
import { getIndustries } from '@/lib/data-service';
import { CTASection } from '@/components/layout/cta-section';

const solutionImages: Record<string, string> = {
  'automation-systems': '/images/catalog/automation-lab.jpg',
  'power-generation': '/images/catalog/gas-turbine-hero.jpg',
  'process-control': '/images/catalog/instrumentation.jpg',
  'fluid-power': '/images/catalog/compressors-pumps.jpg',
};

export async function generateStaticParams() {
  const solutions = await getSolutions();
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = await getSolutionBySlug(slug);
  if (!solution) return { title: 'Solution Not Found' };
  return {
    title: solution.name,
    description: solution.shortDescription,
    alternates: { canonical: `${siteConfig.url}/solutions/${slug}` },
    openGraph: {
      title: solution.name,
      description: solution.shortDescription,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: solution.name }],
    },
  };
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [solution, allSolutions, industries] = await Promise.all([
    getSolutionBySlug(slug),
    getSolutions(),
    getIndustries(),
  ]);

  if (!solution) notFound();

  const solutionIndustries = industries.filter((ind) => solution.industries.includes(ind.slug));
  const relatedSolutions = allSolutions.filter((s) => s.slug !== solution.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: solution.name,
    description: solution.description,
    provider: { '@type': 'Organization', name: siteConfig.name },
    serviceType: solution.features,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Solution Detail"
        title={solution.name}
        description={solution.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Solutions', href: '/solutions' },
          { label: solution.name },
        ]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {solution.features.length} capabilities
            </span>
            <span className="hero-chip">{solutionIndustries.length} sectors</span>
          </>
        }
      />

      {/* Visual + Features / Benefits Box Grid */}
      <section className="section-shell border-b border-border bg-surface">
        <div className="container-shell space-y-8">
          <div className="border border-border overflow-hidden relative aspect-[21/9] min-h-[240px] bg-surface-dark">
            <Image
              src={solutionImages[slug] || solutionImages['automation-systems']}
              alt={solution.name}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111316]/60 to-transparent" />
            <span className="absolute bottom-4 left-4 bg-surface-dark/90 border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              SOL · {solution.slug}
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-border border border-border">
            <div className="bg-surface p-7 lg:p-8">
              <p className="section-kicker mb-3">Scope</p>
              <h2 className="text-2xl font-bold text-primary mb-5">What We Deliver</h2>
              <div className="divide-y divide-border border border-border">
                {solution.features.map((f) => (
                  <div key={f} className="px-4 py-3.5 flex items-start gap-3 bg-background">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-primary">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface p-7 lg:p-8">
              <p className="section-kicker mb-3">Outcomes</p>
              <h2 className="text-2xl font-bold text-primary mb-5">Key Benefits</h2>
              <div className="divide-y divide-border border border-border">
                {solution.benefits.map((b, i) => (
                  <div key={b} className="px-4 py-3.5 flex items-start gap-3 bg-surface-alt/50">
                    <span className="font-mono text-xs font-bold text-accent shrink-0 mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-primary">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-border bg-background">
        <div className="container-shell">
          <p className="section-kicker mb-3">Applications</p>
          <h2 className="text-2xl font-bold text-primary mb-4">Industries Served</h2>
          <div className="flex flex-wrap gap-2">
            {solutionIndustries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="chip text-primary hover:border-primary hover:bg-surface-alt transition-colors"
              >
                {ind.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {relatedSolutions.length > 0 && (
        <section className="section-shell bg-surface">
          <div className="container-shell">
            <p className="section-kicker mb-3">Explore More</p>
            <h2 className="text-2xl font-bold text-primary mb-6">Related Solutions</h2>
            <div className="grid md:grid-cols-3 gap-px bg-border border border-border">
              {relatedSolutions.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/solutions/${rel.slug}`}
                  className="group bg-surface p-6 hover:bg-surface-alt transition-colors flex flex-col justify-between gap-5"
                >
                  <div>
                    <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
                    Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading={`Ready to deploy ${solution.name}?`}
        description={`Contact our team to discuss how ${solution.name.toLowerCase()} fits your facility requirements.`}
        buttons={[
          { label: 'Talk to Our Team', href: '/contact', variant: 'primary' },
          { label: 'Explore Products', href: '/products', variant: 'secondary' },
        ]}
      />
    </>
  );
}
