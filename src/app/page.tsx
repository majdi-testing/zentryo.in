import { HomeHero } from '@/components/home/hero';
import { TrustedBrands } from '@/components/home/trusted-brands';
import { CategoriesSection, type CategoryCard } from '@/components/home/categories';
import { ProductRange } from '@/components/home/product-range';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { IndustriesSection } from '@/components/home/industries';
import { FeaturedProducts } from '@/components/home/featured-products';
import { SolutionsSection } from '@/components/home/solutions';
import { OurProcess } from '@/components/home/our-process';
import { QualityAssurance } from '@/components/home/quality-assurance';
import { GlobalPresence } from '@/components/home/global-presence';
import { TestimonialsSection } from '@/components/home/testimonials';
import { FAQSection } from '@/components/home/faq';
import { HomeContactForm } from '@/components/home/contact-form';
import { getCategories, getCategoryTypes } from '@/lib/catalog/db';
import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

import {
  buildLocalBusinessSchema,
  buildPageMetadata,
  faqSchema,
  howToSourcingSchema,
} from '@/lib/seo';
import { getCatalogStats } from '@/lib/catalog/db';

const HOME_FAQS = [
  {
    question: 'How do I request a quote for industrial or gas turbine spare parts?',
    answer: 'Submit your part number, OEM brand, quantity, and delivery location on our RFQ page, or reach us directly via email (support@zentryo.in) or WhatsApp (+91 870-0198095).',
  },
  {
    question: 'Can ZENTRYO source parts by OEM part number, NSN, or CAGE code?',
    answer: 'Yes. Search 93,600+ indexed part numbers across GE, Siemens, Pratt & Whitney, Bently Nevada, Woodward, ABB, Honeywell, and SKF — or send us any NSN, CAGE code, or nameplate photo.',
  },
  {
    question: 'Do you supply genuine OEM and equivalent replacement components?',
    answer: 'Yes. We supply genuine OEM components as well as verified equivalent aftermarket options depending on your budget, criticality, and lead-time requirements.',
  },
  {
    question: 'Which countries does ZENTRYO export to?',
    answer: 'From New Delhi, India, we export globally to the Middle East (UAE, Saudi Arabia, Oman, Qatar), Southeast Asia, Africa, Europe, and North America under EXW, FOB, CIF, or DDP Incoterms.',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const stats = getCatalogStats();
  return buildPageMetadata({
    title: 'Gas Turbine Spare Parts, Industrial Automation & OEM Components Supplier',
    description: `Search ${stats.productCount.toLocaleString('en-US')}+ verified gas turbine spare parts (GE LM2500, Frame 6B, Siemens V94.2), PLC automation modules, bearings, valves, and Bently Nevada instrumentation. Global B2B RFQ desk in New Delhi, India.`,
    path: '/',
    keywords: [
      ...siteConfig.shortTailKeywords,
      ...siteConfig.longTailKeywords,
    ],
  });
}

export default function HomePage() {
  const dbCategories = getCategories();
  const categories: CategoryCard[] = dbCategories.map((c) => ({
    slug: c.slug,
    name: c.name,
    productCount: c.count,
    subcategories: getCategoryTypes(c.slug, 1)
      .slice(0, 4)
      .map((t) => t.name),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(),
      howToSourcingSchema(),
      faqSchema(HOME_FAQS),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <HomeHero />
      <TrustedBrands />
      <CategoriesSection categories={categories} />
      <ProductRange />
      <WhyChooseUs />
      <IndustriesSection />
      <FeaturedProducts />
      <SolutionsSection />
      <OurProcess />
      <QualityAssurance />
      <GlobalPresence />
      <TestimonialsSection />
      <FAQSection />
      <HomeContactForm />
    </>
  );
}
