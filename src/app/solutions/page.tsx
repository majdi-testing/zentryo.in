import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Cpu, Zap, Gauge, Droplets, CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';
import { getIndustries } from '@/lib/data-service';
import { getSolutions } from '@/lib/repository';
import { CTASection } from '@/components/layout/cta-section';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Industrial Solutions — Automation & Power',
    description: `Comprehensive industrial solutions from ${siteConfig.name}: automation systems, power generation, process control, and fluid power systems for diverse industries.`,
    alternates: { canonical: `${siteConfig.url}/solutions` },
  };
}

const solutionIcons: Record<string, React.ReactNode> = {
  'automation-systems': <Cpu className="h-5 w-5" />,
  'power-generation': <Zap className="h-5 w-5" />,
  'process-control': <Gauge className="h-5 w-5" />,
  'fluid-power': <Droplets className="h-5 w-5" />,
};

export default async function SolutionsPage() {
  const [solutions, industries] = await Promise.all([getSolutions(), getIndustries()]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: solutions.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Service', name: s.name, description: s.description },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Engineering Solutions"
        title="Industrial solutions"
        description="Integrated engineering supply combining automation hardware, power generation spares, process instrumentation, and fluid power components."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solutions' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {solutions.length} solution tracks
            </span>
            <span className="hero-chip">BOM &amp; Retrofit Ready</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
            {solutions.map((solution, index) => {
              const solutionIndustries = industries.filter((ind) =>
                solution.industries.includes(ind.slug)
              );
              return (
                <article key={solution.id} className="bg-surface flex flex-col justify-between">
                  <div>
                    <div className="px-6 py-3.5 border-b border-border bg-surface-alt flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        SOL-{String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-accent">{solutionIcons[solution.id] || <Cpu className="h-5 w-5" />}</span>
                    </div>

                    <div className="p-7">
                      <h2 className="text-2xl font-bold tracking-[-0.02em] text-primary">
                        {solution.name}
                      </h2>
                      <p className="mt-3 text-sm text-muted-foreground leading-7">
                        {solution.description}
                      </p>

                      <div className="mt-6">
                        <p className="field-label mb-2.5">Industries Served</p>
                        <div className="flex flex-wrap gap-1.5">
                          {solutionIndustries.map((ind) => (
                            <Link
                              key={ind.slug}
                              href={`/industries/${ind.slug}`}
                              className="chip hover:border-primary hover:text-primary transition-colors"
                            >
                              {ind.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-6 border-t border-border grid sm:grid-cols-2 gap-6">
                        <div>
                          <p className="field-label mb-2.5">Features</p>
                          <ul className="space-y-2">
                            {solution.features.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="field-label mb-2.5">Benefits</p>
                          <ul className="space-y-2">
                            {solution.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground">
                                <span className="mt-1.5 h-1.5 w-1.5 bg-primary shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="px-7 py-4 border-t border-border bg-background hover:bg-primary hover:text-white flex items-center justify-between transition-colors font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary"
                  >
                    <span>Explore {solution.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Looking for a custom solution scope?"
        description="Share your operating parameters and our team will assemble the right component package and sourcing plan."
        buttons={[
          { label: 'Talk to Our Team', href: '/contact', variant: 'primary' },
          { label: 'Explore Services', href: '/services', variant: 'secondary' },
        ]}
      />
    </>
  );
}
