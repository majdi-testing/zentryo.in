import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PageHero } from '@/components/layout/page-hero';
import { getServiceBySlug, getServices } from '@/lib/repository';
import { CTASection } from '@/components/layout/cta-section';

const serviceImages: Record<string, string> = {
  'engineering-consulting': '/images/catalog/engineering-workshop.jpg',
  'supply-chain': '/images/catalog/supply-warehouse.jpg',
  'maintenance-repair': '/images/catalog/maintenance-repair.jpg',
  'technical-training': '/images/catalog/automation-lab.jpg',
  'quality-inspection': '/images/catalog/mro-tools.jpg',
  'custom-fabrication': '/images/catalog/custom-fabrication.jpg',
};

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
    alternates: { canonical: `${siteConfig.url}/services/${slug}` },
    openGraph: {
      title: service.name,
      description: service.shortDescription,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: service.name }],
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.shortDescription,
    provider: { '@type': 'Organization', name: siteConfig.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Service Specification"
        title={service.name}
        description={service.description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.name },
        ]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {service.features.length} deliverables
            </span>
          </>
        }
      />

      <section className="section-shell bg-surface">
        <div className="container-shell space-y-8">
          <div className="border border-border overflow-hidden relative aspect-[21/9] min-h-[240px] bg-surface-dark">
            <Image
              src={serviceImages[slug] || serviceImages['engineering-consulting']}
              alt={service.name}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 bg-surface-dark/90 border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              SRV · {slug}
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-border border border-border">
            <div className="bg-surface p-7 lg:p-8">
              <p className="section-kicker mb-3">Included</p>
              <h2 className="text-2xl font-bold text-primary mb-5">What We Offer</h2>
              <div className="divide-y divide-border border border-border">
                {service.features.map((f) => (
                  <div key={f} className="px-4 py-3.5 flex items-start gap-3 bg-background">
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-primary">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface p-7 lg:p-8">
              <p className="section-kicker mb-3">Impact</p>
              <h2 className="text-2xl font-bold text-primary mb-5">Why Choose Us</h2>
              <div className="divide-y divide-border border border-border">
                {service.benefits.map((b, i) => (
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

      <CTASection
        variant="light"
        heading="Ready to get started?"
        description={`Contact our team to discuss how ${service.name.toLowerCase()} can support your plant operations.`}
        buttons={[
          { label: 'Contact Us', href: '/contact', variant: 'primary' },
          { label: 'Submit RFQ', href: '/rfq', variant: 'secondary' },
        ]}
      />
    </>
  );
}
