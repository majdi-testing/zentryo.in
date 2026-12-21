import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/page-hero';
import { siteConfig } from '@/config/site';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Privacy Policy',
    description: `Privacy policy for ${siteConfig.name}. Learn how we collect, use, and protect your personal information when purchasing industrial components and services.`,
    alternates: { canonical: `${siteConfig.url}/privacy` },
  };
}

export default function PrivacyPage() {
  const lastUpdated = 'January 1, 2026';

  return (
    <>
      <PageHero
        eyebrow="Legal Document"
        title="Privacy Policy"
        description={`How ${siteConfig.name} collects, uses, and protects enquiry and order information.`}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        meta={<span className="hero-chip hero-chip-mono">Updated {lastUpdated}</span>}
        compact
      />

      <section className="section-shell">
        <div className="container-shell max-w-4xl">
          <div className="border border-border bg-surface p-7 sm:p-10 prose-industrial text-[15px]">
            <h2>1. Introduction</h2>
            <p>
              ZENTRYO (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>
            <p>
              By accessing or using our website, you agree to the terms of this Privacy Policy. If you do not agree, please do not use our website or services.
            </p>

            <h2>2. Information We Collect</h2>
            <h3>Personal Information</h3>
            <ul>
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Company name and position</li>
              <li>Billing and shipping addresses</li>
              <li>Order and quotation details</li>
            </ul>

            <h3>Non-Personal Information</h3>
            <ul>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>IP address</li>
              <li>Pages visited and time spent</li>
              <li>Referring URLs</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <ul>
              <li>To process and fulfill enquiries, RFQs, and orders</li>
              <li>To provide technical documentation and customer support</li>
              <li>To improve our website and catalogue usability</li>
              <li>To comply with legal and export documentation obligations</li>
              <li>To send relevant updates only with your consent</li>
            </ul>

            <h2>4. Information Sharing</h2>
            <p>
              We do not sell your personal information to third parties. We may share details only with trusted logistics, sourcing, or operational partners strictly as needed to fulfill your enquiry or order.
            </p>

            <h2>5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, or disclosure.
            </p>

            <h2>6. Cookies</h2>
            <p>
              Our website uses essential cookies to support core browsing functionality. You may manage cookie preferences directly through your browser settings.
            </p>

            <h2>7. Your Rights</h2>
            <ul>
              <li>Access your personal data</li>
              <li>Request corrections to inaccurate data</li>
              <li>Request deletion subject to legal obligations</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2>8. Contact Us</h2>
            <p>
              Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><br />
              Phone: <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a><br />
              Address: {siteConfig.contact.address}
            </p>

            <h2>9. Changes to This Policy</h2>
            <p>
              Updates will be posted on this page with a revised date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
