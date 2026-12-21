import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { getFAQs } from '@/lib/repository';
import { breadcrumbSchema, buildPageMetadata, faqSchema } from '@/lib/seo';
import { FAQContent } from './faq-content';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'FAQ — Gas Turbine & Industrial Spare Parts Sourcing Questions',
    description: `Answers to common procurement questions at ${siteConfig.name}: OEM part verification, NSN lookup, RFQ turnaround, condition options, quality certificates, and global export shipping.`,
    path: '/faq',
    keywords: [
      'industrial spare parts FAQ',
      'gas turbine parts RFQ process',
      'how to order OEM spare parts India',
      'international shipping industrial components Incoterms',
    ],
  });
}

export default async function FAQPage() {
  const faqs = await getFAQs();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
      ]),
      faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <FAQContent />
    </>
  );
}