import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Terms of Service',
    description: `Terms of service for ${siteConfig.name}. Read our terms and conditions for using our website, purchasing industrial components, and engaging our services.`,
    alternates: { canonical: `${siteConfig.url}/terms` },
  };
}

export default function TermsPage() {
  const lastUpdated = 'January 1, 2026';

  return (
    <>
      <PageHero
        eyebrow="Legal Document"
        title="Terms of Service"
        description={`Commercial and website usage terms for ${siteConfig.name}.`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]}
        meta={<span className="hero-chip hero-chip-mono">Updated {lastUpdated}</span>}
        compact
      />

      <section className="section-shell">
        <div className="container-shell max-w-4xl">
          <div className="border border-border bg-surface p-7 sm:p-10 prose-industrial text-[15px]">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the ZENTRYO website and services, you agree to be bound by these Terms of Service.
            </p>

            <h2>2. Description of Services</h2>
            <p>
              ZENTRYO supplies industrial engineering components, automation systems, gas turbine spare parts, OEM components, and related sourcing services.
            </p>

            <h2>3. User Responsibilities</h2>
            <ul>
              <li>Provide accurate and complete enquiry and specification information</li>
              <li>Use our website and catalogue in compliance with applicable laws</li>
              <li>Do not disrupt, scrape abusively, or interfere with site systems</li>
            </ul>

            <h2>4. Product Information &amp; Quotations</h2>
            <p>
              We aim to keep product references, specifications, and descriptions accurate. Final pricing, availability, Incoterms, and lead times are confirmed solely via formal written quotation.
            </p>

            <h2>5. Orders &amp; Payment</h2>
            <p>
              All orders are subject to written acceptance and stock confirmation. Payment terms are specified on the official quotation or invoice.
            </p>

            <h2>6. Shipping &amp; Delivery</h2>
            <p>
              Delivery timelines are estimates and depend on carrier schedules, customs clearance, and stock location. Risk of loss follows the agreed Incoterms on the purchase order.
            </p>

            <h2>7. Returns &amp; Warranties</h2>
            <p>
              Manufacturer warranties and return eligibility are communicated with each order quotation. Custom-sourced and made-to-order items are non-returnable unless otherwise agreed.
            </p>

            <h2>8. Intellectual Property</h2>
            <p>
              All website content, layout, text, and graphics belong to ZENTRYO or its respective licensors. Third-party manufacturer names and trademarks belong to their respective owners and are used strictly for product identification and compatibility reference.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>
              ZENTRYO shall not be liable for indirect, incidental, or consequential damages arising from website usage or order delays. Total liability shall not exceed the amount paid for the specific component or service in question.
            </p>

            <h2>10. Contact Information</h2>
            <p>
              Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><br />
              Phone: <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a><br />
              Address: {siteConfig.contact.address}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
