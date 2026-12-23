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
import { homeContent } from '@/content/home';
import type { Metadata } from 'next';

import {
  buildLocalBusinessSchema,
  buildPageMetadata,
  faqSchema,
  howToSourcingSchema,
} from '@/lib/seo';

const HOME_FAQS = homeContent.faq.items;

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = homeContent;
  return buildPageMetadata({
    title: { absolute: seo.title },
    description: seo.description,
    path: seo.path,
    keywords: [
      seo.primaryKeyword,
      ...seo.secondaryKeywords,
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
      <ProductRange />
      <CategoriesSection categories={categories} />
      <TrustedBrands />
      <SolutionsSection />
      <IndustriesSection />
      <WhyChooseUs />
      <OurProcess />
      <QualityAssurance />
      <GlobalPresence />
      <FeaturedProducts />
      <TestimonialsSection />
      <FAQSection />
      <HomeContactForm />
    </>
  );
}
