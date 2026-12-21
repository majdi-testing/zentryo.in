import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ClipboardList, FileCheck, Search, Wrench } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { SectionHeading } from '@/components/layout/section-heading';
import { CTASection } from '@/components/layout/cta-section';
import { siteConfig } from '@/config/site';
import { getServices } from '@/lib/repository';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Industrial Services — Engineering & Sourcing',
    description: `Comprehensive industrial services from ${siteConfig.name}: engineering consulting, supply chain management, technical training, quality inspection, and custom fabrication.`,
    alternates: { canonical: `${siteConfig.url}/services` },
  };
}

const serviceImages: Record<string, string> = {
  'engineering-consulting': '/images/catalog/engineering-workshop.jpg',
  'supply-chain': '/images/catalog/supply-warehouse.jpg',
  'technical-training': '/images/catalog/automation-lab.jpg',
  'quality-inspection': '/images/catalog/maintenance-repair.jpg',
  'custom-fabrication': '/images/catalog/custom-fabrication.jpg',
};

const processSteps = [
  { step: '01', title: 'Scope definition', description: 'Requirements, site context, and technical constraints documented upfront.', icon: Search },
  { step: '02', title: 'Technical plan', description: 'Clear deliverables, ownership, and acceptance criteria aligned to your schedule.', icon: ClipboardList },
  { step: '03', title: 'Execution & control', description: 'Coordinated sourcing, inspection, or engineering work with traceable records.', icon: Wrench },
  { step: '04', title: 'Handover support', description: 'Final paperwork, certificates, and practical commissioning follow-up.', icon: FileCheck },
];

export default async function ServicesPage() {
  const services = await getServices();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Service', name: s.name, description: s.description, url: `${siteConfig.url}/services/${s.slug}` },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Services Catalogue"
        title="Industrial services built for dependable delivery"
        description="Scope-driven services for sourcing, inspection, consulting, and technical execution with documented outputs."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {services.length} service lines
            </span>
            <span className="hero-chip">Documented handover</span>
          </>
        }
      />

      <section className="section-shell border-b border-border bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Service Lines"
            title="Structured support across the lifecycle"
            description="Select any service line to inspect scope, deliverables, and request details."
            action={
              <Link href="/rfq" className="btn-primary">
                Submit RFQ <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="grid gap-px bg-border border border-border md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const image = serviceImages[service.id] || serviceImages['engineering-consulting'];
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group bg-surface flex flex-col hover:bg-surface-alt transition-colors"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-alt">
                    <Image
                      src={image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 bg-surface-dark text-white px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em]">
                      SRV-{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="text-lg font-bold tracking-[-0.015em] text-primary group-hover:text-accent transition-colors">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {service.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.features.slice(0, 3).map((feature) => (
                        <span key={feature} className="chip">{feature}</span>
                      ))}
                    </div>
                  </div>

                  <div className="px-6 py-3.5 border-t border-border bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                      View Service Scope
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell bg-surface">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Execution Model"
            title="Controlled workflow from enquiry to handover"
          />
          <div className="grid gap-px bg-border border border-border md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="bg-surface p-6 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xl font-bold text-accent">{item.step}</span>
                    <Icon className="h-4.5 w-4.5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-primary">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        heading="Need a service scope tailored to your plant?"
        description="Share your application, target standards, and timeline — we will structure the right package."
        buttons={[
          { label: 'Request Consultation', href: '/contact', variant: 'primary' },
          { label: 'Submit RFQ', href: '/rfq', variant: 'secondary' },
        ]}
      />
    </>
  );
}
