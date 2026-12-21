import type { Metadata } from 'next';
import { Award, Download, Calendar } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';
import { getCertificates } from '@/lib/repository';
import { formatDate } from '@/lib/utils';
import { CTASection } from '@/components/layout/cta-section';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Quality Certifications — ISO 9001 & AS9100D',
    description: `View quality certifications from ${siteConfig.name}: ISO 9001, ISO 14001, AS9100D, API Q1, CE, and ATEX.`,
    alternates: { canonical: `${siteConfig.url}/certificates` },
  };
}

export default async function CertificatesPage() {
  const certificates = await getCertificates();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: certificates.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'CreativeWork', name: c.name, description: c.description },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Compliance & Standards"
        title="Certifications & quality records"
        description="Reference documentation and internationally recognized quality standards maintained across our sourcing and fulfillment operations."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Certificates' }]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {certificates.length} certificates
            </span>
            <span className="hero-chip">Audit-ready files</span>
          </>
        }
      />

      <section className="section-shell">
        <div className="container-shell">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {certificates.map((cert, index) => (
              <article key={cert.id} className="bg-surface flex flex-col justify-between">
                <div>
                  <div className="px-6 py-3.5 border-b border-border bg-surface-alt flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      CERT-{String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="chip chip-accent">{cert.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="w-10 h-10 border border-border bg-background flex items-center justify-center text-accent mb-4">
                      <Award className="h-5 w-5" />
                    </div>
                    <h2 className="text-lg font-bold text-primary leading-snug">{cert.name}</h2>
                    <p className="mt-2 text-xs text-muted-foreground leading-6">{cert.description}</p>

                    <div className="mt-5 pt-4 border-t border-border space-y-1.5 font-mono text-[11px] text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <Award className="h-3.5 w-3.5 text-accent" /> {cert.issuer}
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5" /> Issued: {formatDate(cert.issueDate)}
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5" /> Valid till: {formatDate(cert.expiryDate)}
                      </p>
                    </div>
                  </div>
                </div>
                <a
                  href={cert.file}
                  download
                  className="px-6 py-3.5 border-t border-border bg-background hover:bg-primary hover:text-white flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary transition-colors"
                >
                  <span>Download Certificate</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        heading="Need compliance documentation for an order?"
        description="Mention required mill test certificates, COO, or inspection reports when submitting your RFQ."
        buttons={[
          { label: 'Request Documentation', href: '/contact', variant: 'primary' },
          { label: 'Submit RFQ', href: '/rfq', variant: 'secondary' },
        ]}
      />
    </>
  );
}
