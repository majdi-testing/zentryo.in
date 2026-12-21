import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
  searchCatalog,
} from '@/lib/catalog/db';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { getCategoryImage } from '@/lib/utils';

export const dynamic = 'force-dynamic';

interface CatchAllProps {
  params: Promise<{ slug: string[] }>;
}

const LEGACY_CATEGORY_MAP: Record<string, string> = {
  bearings: 'mechanical-transmission-bearings',
  valves: 'valves-actuators',
  automation: 'automation-controls',
  'gas-turbine-parts': 'turbine-parts',
  'hydraulics-pneumatics': 'compressor-parts',
  electrical: 'electrical-motors',
  sensors: 'instrumentation',
  controllers: 'automation-controls',
  manifolds: 'piping-fittings',
  filters: 'seals-filters',
  seals: 'seals-filters',
  gears: 'mechanical-transmission-bearings',
  couplings: 'mechanical-transmission-bearings',
  fasteners: 'mechanical-transmission-bearings',
  'plc-accessories': 'automation-controls',
};

import {
  breadcrumbSchema,
  buildPageMetadata,
  buildProductFaqs,
  faqSchema,
  productDetailSchema,
} from '@/lib/seo';

export async function generateMetadata({ params }: CatchAllProps): Promise<Metadata> {
  const { slug: segments } = await params;
  if (!segments?.length) return { title: 'Not Found' };

  const product = getProductBySlug(segments[0]);
  if (!product) {
    return buildPageMetadata({
      title: 'Product Not Found',
      description: 'The requested spare part could not be found.',
      path: `/products/${segments[0]}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${product.partNumber} ${product.type} — ${product.brand} Spare Part${product.nsn ? ` (NSN ${product.nsn})` : ''}`,
    description:
      product.description ||
      `Buy ${product.brand} ${product.partNumber} (${product.displayTitle}) — ${product.type} in ${product.category}. Verify condition, lead time, documentation${product.nsn ? `, NSN ${product.nsn}` : ''}, and request a fast B2B RFQ from ${siteConfig.name}.`,
    path: `/products/${product.slug}`,
    image: getCategoryImage(product.categorySlug),
    imageAlt: `${product.brand} ${product.partNumber} ${product.type}`,
    keywords: [
      product.partNumber,
      `${product.brand} ${product.partNumber}`,
      `buy ${product.brand} ${product.partNumber}`,
      `${product.partNumber} price quote`,
      `${product.brand} ${product.type.toLowerCase()} spare part`,
      `${product.category.toLowerCase()} supplier India`,
      ...(product.nsn ? [`NSN ${product.nsn}`, product.nsn] : []),
    ],
  });
}

export default async function ProductsCatchAllPage({ params }: CatchAllProps) {
  const { slug: segments } = await params;
  if (!segments?.length) notFound();

  // Map legacy category routes (/products/bearings, /products/valves, etc.) cleanly to /products?category=...
  if (segments.length === 1 || segments.length === 2) {
    const mappedCat = LEGACY_CATEGORY_MAP[segments[0].toLowerCase()];
    if (mappedCat) redirect(`/products?category=${mappedCat}`);
    const directCat = getCategoryBySlug(segments[0]);
    if (directCat) redirect(`/products?category=${directCat.slug}`);
  }

  const product = getProductBySlug(segments[0]);
  if (!product) {
    // Try quick lookup by part number
    const fallback = searchCatalog({ search: segments[0].replace(/-/g, ' '), limit: 1 });
    if (fallback.products.length > 0 && fallback.products[0].slug === segments[0].toLowerCase()) {
      redirect(`/products/${fallback.products[0].slug}`);
    }
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  const waDigits = siteConfig.contact.phone.replace(/[^0-9]/g, '').slice(-10);

  const specRows: [string, string][] = [
    ['Part Number', product.partNumber],
    ['Manufacturer / Brand', product.brand],
    ['Category', product.category],
    ['Part Type', product.type],
    ...(product.nsn ? ([['NSN', product.nsn]] as [string, string][]) : []),
    ...(product.cage ? ([['CAGE Code', product.cage]] as [string, string][]) : []),
    ['Condition', product.condition],
    ['Availability', product.availability],
    ...(product.specifications
      ? Object.entries(product.specifications).slice(0, 12).map(([k, v]) => [k, String(v)] as [string, string])
      : []),
  ];

  const productFaqs = buildProductFaqs(product);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: product.category, path: `/products?category=${product.categorySlug}` },
        { name: product.type, path: `/products?category=${product.categorySlug}&type=${product.typeSlug}` },
        { name: product.partNumber, path: `/products/${product.slug}` },
      ]),
      productDetailSchema(product),
      faqSchema(productFaqs),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <section className="bg-background border-b border-border py-6">
        <div className="container-shell">
          <div className="border border-border bg-surface">
            <div className="px-5 py-3 border-b border-border bg-surface-alt">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Products', href: '/products' },
                  { label: product.category, href: `/products?category=${product.categorySlug}` },
                  { label: product.type, href: `/products?category=${product.categorySlug}&type=${product.typeSlug}` },
                  { label: product.partNumber },
                ]}
              />
            </div>

            <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Link href={`/brands/${product.brandSlug}`} className="chip chip-dark font-mono hover:bg-accent hover:border-accent transition-colors">
                    {product.brand}
                  </Link>
                  <Link href={`/products?category=${product.categorySlug}`} className="chip hover:border-primary">
                    {product.category}
                  </Link>
                  <Link href={`/products?category=${product.categorySlug}&type=${product.typeSlug}`} className="chip chip-accent hover:opacity-90">
                    {product.type}
                  </Link>
                  {product.nsn && <span className="chip chip-mono text-primary">NSN {product.nsn}</span>}
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.06] text-primary">
                  <span className="font-mono text-accent">{product.partNumber}</span> — {product.brand} {product.type}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
                  {product.displayTitle}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-2">
                <span className="chip chip-mono text-primary font-semibold">
                  {product.availability}
                </span>
                <p className="font-mono text-[11px] text-muted-foreground">
                  Condition: <span className="text-primary font-semibold">{product.condition}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 space-y-8">
            <div className="border border-border bg-surface p-4 sm:p-5 grid sm:grid-cols-12 gap-px bg-border">
              <div className="sm:col-span-7 relative aspect-[4/3] bg-surface-alt overflow-hidden">
                <Image
                  src={getCategoryImage(product.categorySlug)}
                  alt={`${product.brand} ${product.partNumber}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-surface-dark/90 text-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase">
                  Ref Visual · {product.brand}
                </span>
              </div>
              <div className="sm:col-span-5 bg-surface p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                    Supply Assurance
                  </p>
                  <h2 className="text-lg font-bold text-primary mt-1">
                    Verified industrial spare part
                  </h2>
                  <p className="text-xs text-muted-foreground leading-6 mt-2">
                    {product.description || `Request a formal quotation for ${product.brand} ${product.partNumber}. Condition, lead time, and certification options are confirmed prior to order.`}
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-border text-xs text-primary">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> OEM &amp; traceable options</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Worldwide export packing</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Commercial quote on request</li>
                </ul>
              </div>
            </div>

            {/* Specification Table */}
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary mb-3">
                Technical Specifications
              </h2>
              <div className="table-shell">
                <table>
                  <thead>
                    <tr>
                      <th className="w-2/5">Parameter</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specRows.map(([k, v]) => (
                      <tr key={k}>
                        <td className="font-mono text-xs font-semibold text-primary">{k}</td>
                        <td className="text-foreground break-words">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Visible AEO Part FAQ Block */}
            <div className="border border-border bg-surface">
              <div className="px-5 py-3.5 border-b border-border bg-surface-alt">
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Frequently Asked Questions — {product.partNumber}
                </h2>
              </div>
              <div className="divide-y divide-border">
                {productFaqs.map((faq) => (
                  <div key={faq.question} className="p-5">
                    <h3 className="text-sm font-bold text-primary">{faq.question}</h3>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-6">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Parts */}
            {related.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Related Part Numbers
                  </h2>
                  <Link href={`/products?category=${product.categorySlug}`} className="font-mono text-[10px] font-semibold uppercase text-accent hover:underline">
                    More in {product.category} →
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-px bg-border border border-border">
                  {related.map((r) => (
                    <Link
                      key={r.slug}
                      href={`/products/${r.slug}`}
                      className="group bg-surface p-5 hover:bg-surface-alt transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase text-muted-foreground">{r.brand} · {r.type}</span>
                        <p className="font-mono text-sm font-bold text-primary group-hover:text-accent mt-1">
                          {r.partNumber}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                          {r.displayTitle}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] font-semibold uppercase text-accent">
                        View Part →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Quote Desk */}
          <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-4">
            <div className="border border-primary bg-surface">
              <div className="px-5 py-4 bg-surface-dark text-white">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Direct RFQ Desk
                </p>
                <h3 className="text-lg font-bold mt-1">Quote {product.partNumber}</h3>
              </div>
              <div className="divide-y divide-border text-sm">
                <div className="data-row">
                  <span className="data-label">Part No.</span>
                  <span className="font-mono text-xs font-bold text-primary">{product.partNumber}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">Brand</span>
                  <span className="data-value">{product.brand}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">Category</span>
                  <span className="data-value">{product.category}</span>
                </div>
                <div className="data-row">
                  <span className="data-label">Condition</span>
                  <span className="data-value">{product.condition}</span>
                </div>
              </div>
              <div className="p-5 bg-surface-alt border-t border-border space-y-2.5">
                <Link
                  href={`/rfq?productName=${encodeURIComponent(product.displayTitle)}&productSKU=${encodeURIComponent(product.partNumber)}`}
                  className="btn-primary w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> Request Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/91${waDigits}?text=${encodeURIComponent(`Hi Zentryo, please quote ${product.brand} ${product.partNumber}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="font-mono text-[10px] text-center text-muted-foreground pt-1 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" /> Reply typically within 4–24 hrs
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
