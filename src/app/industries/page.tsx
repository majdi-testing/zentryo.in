import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Zap, Fuel, Ship, Bolt, Factory, Car, Plane, FlaskRound, Pickaxe, Pill } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';
import { getIndustries } from '@/lib/data-service';
import { CTASection } from '@/components/layout/cta-section';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Industries We Serve — Power & Oil & Gas',
    description: `${siteConfig.name} serves power generation, oil & gas, marine, manufacturing, aerospace, and chemical processing with industrial components and automation solutions.`,
    alternates: { canonical: `${siteConfig.url}/industries` },
  };
}

const industryIcons: Record<string, React.ReactNode> = {
  'power-generation': <Zap className="h-5 w-5" />,
  'oil-gas': <Fuel className="h-5 w-5" />,
  marine: <Ship className="h-5 w-5" />,
  energy: <Bolt className="h-5 w-5" />,
  manufacturing: <Factory className="h-5 w-5" />,
  automotive: <Car className="h-5 w-5" />,
  aerospace: <Plane className="h-5 w-5" />,
  chemical: <FlaskRound className="h-5 w-5" />,
  mining: <Pickaxe className="h-5 w-5" />,
  pharmaceutical: <Pill className="h-5 w-5" />,
};

export default async function IndustriesPage() {
  const industries = await getIndustries();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: industries.map((ind, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Organization', name: ind.name, description: ind.shortDescription },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Sector Directory"
        title="Industries we serve"
        description="From power plants to marine vessels and precision manufacturing lines, ZENTRYO supplies components built for continuous industrial operation."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {industries.length} sectors
            </span>
            <span className="hero-chip">Global B2B supply</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border">
            {industries.map((industry, index) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group bg-surface flex flex-col justify-between hover:bg-surface-alt transition-colors"
              >
                <div className="p-6 flex-1">
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                      {industryIcons[industry.slug] || <Factory className="h-5 w-5" />}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-muted-foreground tracking-[0.1em]">
                      SEC-{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold tracking-[-0.015em] text-primary group-hover:text-accent transition-colors">
                    {industry.name}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>
                <div className="px-6 py-3.5 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] tabular-nums">
                    {industry.productCount} products
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Don't see your exact sector?"
        description="ZENTRYO supports specialized industrial plants and engineering contractors. Share your operating specs with our desk."
        buttons={[
          { label: 'Contact Us', href: '/contact', variant: 'primary' },
          { label: 'Submit RFQ', href: '/rfq', variant: 'secondary' },
        ]}
      />
    </>
  );
}
