import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Award, CheckCircle2, Clock, Factory, Globe, Headphones, Mail, Package, ShieldCheck, Target, TrendingUp, Users } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { SectionHeading } from '@/components/layout/section-heading';
import { MetricStrip } from '@/components/layout/metric-strip';
import { CTASection } from '@/components/layout/cta-section';
import { siteConfig } from '@/config/site';
import { getTeamMembers, getStatistics } from '@/lib/repository';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'About Us — Industrial Components Supplier',
    description: `Learn about ${siteConfig.name}, a trusted supplier of industrial components, automation systems, and engineering solutions with 25+ years of experience.`,
    alternates: { canonical: `${siteConfig.url}/about` },
    openGraph: {
      title: `About ${siteConfig.name} — Industrial Components Supplier`,
      description: `Discover our mission, vision, and commitment to industrial excellence as a trusted supplier of industrial components and automation systems.`,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
  };
}

const milestones = [
  { year: '2000', title: 'Founded', description: 'ZENTRYO established with a vision to streamline industrial component supply.' },
  { year: '2005', title: 'Global Expansion', description: 'Expanded operations to 20+ countries with partnerships across Europe and Asia.' },
  { year: '2010', title: 'ISO Certification', description: 'Achieved ISO 9001 quality management certification for structured fulfillment.' },
  { year: '2015', title: '10,000 Products', description: 'Catalog surpassed 10,000 industrial components serving 15 major sectors.' },
  { year: '2020', title: 'Digital Transformation', description: 'Launched digital catalogue platform with faster sourcing and logistics workflows.' },
  { year: '2024', title: 'Global Reach', description: 'Supporting 2,500+ industrial clients across 80+ countries.' },
];

const highlights = [
  { icon: Globe, text: 'Global supply chain spanning 80+ countries' },
  { icon: Package, text: '50,000+ industrial component references' },
  { icon: ShieldCheck, text: 'ISO 9001 & ISO 14001 certified quality systems' },
  { icon: Users, text: '500+ OEM & manufacturing partners worldwide' },
  { icon: Headphones, text: 'Responsive technical sourcing & RFQ support' },
  { icon: TrendingUp, text: '25+ years of industrial procurement experience' },
];

const values = [
  'Uncompromising quality and spec precision',
  'Integrity and transparent lead-time reporting',
  'Continuous improvement in sourcing workflows',
  'Customer-first partnership for plant uptime',
  'Responsible handling and sustainability',
];

export default async function AboutPage() {
  const [team, stats] = await Promise.all([getTeamMembers(), getStatistics()]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/og-image.jpg`,
    foundingDate: '2000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.locality,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phone,
      contactType: 'customer service',
      email: siteConfig.contact.email,
    },
    sameAs: [siteConfig.social.linkedin, siteConfig.social.twitter, siteConfig.social.youtube],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="About Zentryo · Since 2000"
        title="Industrial supply, built for serious operations."
        description="For over 25 years, ZENTRYO has supported power generation, oil & gas, marine, manufacturing, aerospace, and process industries with certified components, technical sourcing, and dependable delivery."
        crumbs={[{ label: 'About' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong">Founded 2000</span>
            <span className="hero-chip">80+ countries</span>
            <span className="hero-chip hero-chip-mono">ISO 9001 / 14001</span>
          </>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Get in Touch <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/products" className="btn-outline">
            Explore Catalogue
          </Link>
        </div>
      </PageHero>

      {/* Profile Split Box */}
      <section className="section-shell border-b border-border bg-surface">
        <div className="container-shell grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="border border-border bg-background">
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
                <Image
                  src="/images/catalog/automation-lab.jpg"
                  alt="ZENTRYO industrial automation engineering team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 bg-surface-dark text-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  ZENTRYO · HQ
                </span>
              </div>
              <div className="grid grid-cols-3 gap-px bg-border">
                {[
                  { value: '50K+', label: 'Products' },
                  { value: '2.5K+', label: 'Clients' },
                  { value: '80+', label: 'Countries' },
                ].map((item) => (
                  <div key={item.label} className="bg-surface p-4 text-center">
                    <div className="text-lg font-extrabold text-primary tabular-nums">{item.value}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground mt-0.5">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Company Profile"
              title="Your trusted industrial partner"
              description="ZENTRYO supplies industrial engineering components, automation systems, gas turbine spare parts, and OEM replacements across critical industries worldwide."
            />
            <div className="data-panel">
              <div className="data-panel-head">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Capabilities at a Glance
                </span>
              </div>
              <div className="divide-y divide-border">
                {highlights.map((item) => (
                  <div key={item.text} className="px-5 py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 border border-border bg-background flex items-center justify-center text-accent shrink-0">
                        <item.icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-primary">{item.text}</span>
                    </div>
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values 3-box hairline grid */}
      <section className="section-shell border-b border-border bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Foundation"
            title="What drives our work"
            description="The principles behind how we source, verify, document, and deliver components."
          />
          <div className="grid lg:grid-cols-3 gap-px bg-border border border-border">
            <div className="bg-surface p-7 lg:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="chip chip-mono">01 / Mission</span>
                <Target className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-primary">
                  Empower industrial operations
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Empower industrial operations worldwide with reliable engineering components, automation hardware, and practical sourcing support that protect uptime, safety, and efficiency.
                </p>
              </div>
            </div>

            <div className="bg-surface p-7 lg:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="chip chip-mono">02 / Vision</span>
                <Globe className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-primary">
                  Set the sourcing standard
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Be a globally trusted industrial supply partner recognized for spec accuracy, clear commercial execution, and dependable component delivery.
                </p>
              </div>
            </div>

            <div className="bg-surface p-7 lg:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="chip chip-mono">03 / Values</span>
                <Award className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-primary">
                  Built on accountability
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {values.map((value) => (
                    <li key={value} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 bg-accent shrink-0" />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Metrics Strip */}
      <section className="bg-drafting-dark border-b border-border-dark py-12 lg:py-14">
        <div className="container-shell">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker-dark mb-2">Operational Scale</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                Measured by delivery, not claims.
              </h2>
            </div>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.14em] text-[#7c818a]">
              Zentryo · Metrics
            </span>
          </div>
          <MetricStrip metrics={stats} tone="dark" />
        </div>
      </section>

      {/* Timeline Ledger */}
      <section className="section-shell border-b border-border bg-surface">
        <div className="container-shell grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Timeline"
              title="A legacy of industrial growth"
              description="From focused component sourcing to global B2B fulfillment."
            />
            <div className="border border-border bg-background divide-y divide-border">
              <div className="p-4 flex items-center gap-3 text-sm text-primary font-medium">
                <Clock className="h-4 w-4 text-accent" /> 25+ years operating
              </div>
              <div className="p-4 flex items-center gap-3 text-sm text-primary font-medium">
                <Factory className="h-4 w-4 text-accent" /> Multi-industry coverage
              </div>
              <div className="p-4 flex items-center gap-3 text-sm text-primary font-medium">
                <ShieldCheck className="h-4 w-4 text-accent" /> Quality-led processes
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 data-panel">
            <div className="data-panel-head">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                Milestone Index
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">2000 — 2024</span>
            </div>
            <div className="divide-y divide-border">
              {milestones.map((m, idx) => (
                <div
                  key={m.year}
                  className="grid gap-2 md:grid-cols-[110px_180px_1fr] md:items-start md:gap-6 px-5 py-5 hover:bg-surface-alt/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="chip chip-dark chip-mono">{m.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-primary">{m.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="section-shell bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Leadership"
            title="Experts behind the supply chain"
            description="Focused on sourcing accuracy, technical support, and dependable outcomes."
          />
          <div className="grid gap-px bg-border border border-border md:grid-cols-2 xl:grid-cols-3">
            {team.map((member) => (
              <article key={member.id} className="bg-surface flex flex-col">
                <div className="flex items-start gap-4 p-5 border-b border-border">
                  <div className="h-14 w-14 border border-border bg-surface-dark text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                    {member.name.replace(/^Dr\.\s*/i, '').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                      {member.department}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-primary">{member.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{member.designation}</p>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm leading-6 text-muted-foreground">{member.bio}</p>
                  <div className="pt-3 border-t border-border flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      Connect
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="w-8 h-8 border border-border bg-background flex items-center justify-center text-primary hover:border-primary hover:text-accent transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={siteConfig.social.linkedin}
                        className="w-8 h-8 border border-border bg-background flex items-center justify-center text-primary hover:border-primary hover:text-accent transition-colors"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <Globe className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Ready to partner with a dependable industrial supplier?"
        description="Contact our team to discuss sourcing, technical requirements, compliance documentation, and delivery schedules."
        buttons={[
          { label: 'Contact Us', href: '/contact', variant: 'primary' },
          { label: 'Browse Products', href: '/products', variant: 'secondary' },
        ]}
      />
    </>
  );
}
