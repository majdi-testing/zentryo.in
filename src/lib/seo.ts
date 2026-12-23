import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { CatalogProduct } from '@/lib/catalog/db';
import { getCategoryImage } from '@/lib/utils';

export function absoluteUrl(path: string): string {
  if (!path) return siteConfig.url;
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface PageMetadataInput {
  title: Metadata['title'];
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
  authors,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image || siteConfig.ogImage);
  const isAbsoluteTitle =
    typeof title === 'object' && title !== null && 'absolute' in title;
  const titleText =
    typeof title === 'string'
      ? title
      : isAbsoluteTitle
        ? String((title as { absolute?: string }).absolute ?? siteConfig.name)
        : title && typeof title === 'object' && 'default' in title
          ? String((title as { default?: string }).default ?? siteConfig.name)
          : String(siteConfig.name);
  const alt = imageAlt || `${siteConfig.name} — ${titleText}`;
  const ogTitle =
    isAbsoluteTitle || /ZENTRYO?/i.test(titleText)
      ? titleText
      : `${titleText} | ${siteConfig.name}`;
  const mergedKeywords = Array.from(
    new Set([...keywords, ...siteConfig.shortTailKeywords.slice(0, 8)])
  );

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: url,
      languages: {
        en: url,
        'x-default': url,
      },
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'en_US',
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt }],
      ...(type === 'article' && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.png'),
      width: 1200,
      height: 324,
      caption: `${siteConfig.name} logo`,
    },
    image: absoluteUrl(siteConfig.ogImage),
    description: siteConfig.description,
    foundingDate: siteConfig.organization.foundingDate,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.locality,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Middle East' },
      { '@type': 'Place', name: 'Southeast Asia' },
      { '@type': 'Place', name: 'Europe' },
      { '@type': 'Place', name: 'Africa' },
      { '@type': 'Place', name: 'North America' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    knowsAbout: [
      'Gas turbine spare parts',
      'GE LM2500 and Frame 6B turbine components',
      'Siemens V94.2 and SGT spare parts',
      'Pratt & Whitney industrial turbine spares',
      'Industrial automation and PLC modules',
      'Bently Nevada vibration monitoring instrumentation',
      'Industrial valves, actuators and manifolds',
      'Bearings, gearboxes and mechanical power transmission',
      'Electrical motors, VFDs and switchgear',
      'NSN and CAGE code spare parts sourcing',
      'Global B2B export and MRO procurement',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.phone,
        contactType: 'sales',
        email: siteConfig.contact.email,
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.contact.secondaryPhone,
        contactType: 'customer support',
        email: siteConfig.contact.contactEmail,
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: siteConfig.organization.sameAs,
  };
}

export function buildWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}/#organization` },
    inLanguage: 'en',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/products?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    '@type': 'WholesaleStore',
    '@id': `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl(siteConfig.ogImage),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.locality,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.contact.coordinates.lat,
      longitude: siteConfig.contact.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function howToSourcingSchema() {
  return {
    '@type': 'HowTo',
    name: 'How to Source Gas Turbine & Industrial Spare Parts from ZENTRYO',
    description:
      'Step-by-step B2B RFQ procurement process for ordering OEM and equivalent industrial spare parts worldwide.',
    totalTime: 'P1D',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Share part number or BOM',
        text: 'Submit the OEM part number, manufacturer brand, quantity, or nameplate photo via the RFQ form, email, or WhatsApp.',
        url: absoluteUrl('/rfq'),
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Technical verification & sourcing',
        text: 'Our team confirms part compatibility, stock availability, condition options (new/overhauled/surplus), and NSN/CAGE cross-references.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Receive formal commercial quotation',
        text: 'Get a clear quotation specifying unit pricing, lead time, Incoterms (EXW/FOB/CIF/DDP), and compliance documentation.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Pre-dispatch check & global shipping',
        text: 'Orders undergo visual and quantity verification before protective industrial packing and tracked air/sea/courier dispatch.',
      },
    ],
  };
}

export function collectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; url: string }[];
}) {
  return {
    '@type': 'CollectionPage',
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: { '@id': `${siteConfig.url}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: absoluteUrl(item.url),
      })),
    },
  };
}

export function productDetailSchema(product: CatalogProduct) {
  const image = absoluteUrl(getCategoryImage(product.categorySlug));
  const condLower = product.condition.toLowerCase();
  const itemCondition = condLower.includes('refurb') || condLower.includes('overhaul')
    ? 'https://schema.org/RefurbishedCondition'
    : 'https://schema.org/NewCondition';

  const availability = product.availability.toLowerCase().includes('in stock')
    ? 'https://schema.org/InStock'
    : 'https://schema.org/MadeToOrder';

  return {
    '@type': 'Product',
    '@id': `${absoluteUrl(`/products/${product.slug}`)}#product`,
    name: `${product.brand} ${product.partNumber} ${product.type}`,
    description:
      product.description ||
      `${product.brand} ${product.partNumber} (${product.displayTitle}) supplied by ${siteConfig.name} with verified documentation and global export delivery.`,
    sku: product.partNumber,
    mpn: product.partNumber,
    image: [image],
    category: `${product.category} > ${product.type}`,
    brand: { '@type': 'Brand', name: product.brand },
    manufacturer: { '@type': 'Organization', name: product.brand },
    itemCondition,
    additionalProperty: [
      ...(product.nsn ? [{ '@type': 'PropertyValue', name: 'NSN', value: product.nsn }] : []),
      ...(product.cage ? [{ '@type': 'PropertyValue', name: 'CAGE Code', value: product.cage }] : []),
      { '@type': 'PropertyValue', name: 'Part Type', value: product.type },
      { '@type': 'PropertyValue', name: 'Condition', value: product.condition },
      { '@type': 'PropertyValue', name: 'Supply Scope', value: 'OEM / Verified Equivalent' },
    ],
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: 'USD',
      availability,
      itemCondition,
      seller: { '@id': `${siteConfig.url}/#organization` },
      areaServed: 'Worldwide',
    },
  };
}

export function buildProductFaqs(product: CatalogProduct): { question: string; answer: string }[] {
  return [
    {
      question: `Where can I buy ${product.brand} ${product.partNumber} ${product.type}?`,
      answer: `You can request a formal quote for ${product.brand} ${product.partNumber} directly from ZENTRYO via our RFQ form, email (${siteConfig.contact.email}), or WhatsApp (${siteConfig.contact.phone}). We confirm current availability, lead time, and global shipping options.`,
    },
    {
      question: `What condition options are available for ${product.partNumber}?`,
      answer: `Typical supply status for ${product.partNumber} is "${product.condition}". Depending on stock lot, OEM new, factory surplus, or overhauled/serviceable units may be offered with full documentation details in the quotation.`,
    },
    {
      question: `Does ZENTRYO ship ${product.brand} ${product.partNumber} internationally?`,
      answer: `Yes. ZENTRYO ships industrial and gas turbine spare parts from New Delhi, India to the Middle East, Southeast Asia, Europe, Africa, and North America under EXW, FOB, CIF, or DDP Incoterms.`,
    },
    {
      question: `What details should I include when requesting a quote for ${product.partNumber}?`,
      answer: `Include part number ${product.partNumber}${product.nsn ? ` (NSN ${product.nsn})` : ''}, required quantity, preferred condition, destination city/country, and any required certificates (e.g., COC, mill test reports, or inspection documents).`,
    },
  ];
}
