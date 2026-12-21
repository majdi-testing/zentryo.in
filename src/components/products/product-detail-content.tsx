import Image from 'next/image';
import Link from 'next/link';
import { FileText, Download, CheckCircle2, ArrowUpRight, ShieldCheck, Layers } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getRelatedProducts } from '@/lib/data-service';
import { cn, getAvailabilityColor, getAvailabilityLabel, productImages, getImageIndex } from '@/lib/utils';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ProductCard } from '@/components/products/product-card';
import type { Product } from '@/types';

export async function ProductDetailContent({ product }: { product: Product }) {
  const relatedProducts = await getRelatedProducts(product);

  const availabilityColor = getAvailabilityColor(product.availability);
  const availabilityLabel = getAvailabilityLabel(product.availability);
  const baseIdx = getImageIndex(product.name);
  const categorySlug = product.category.toLowerCase().replace(/\s+/g, '-');

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteConfig.url}/products` },
          { '@type': 'ListItem', position: 3, name: product.category, item: `${siteConfig.url}/products?category=${categorySlug}` },
          { '@type': 'ListItem', position: 4, name: product.name, item: `${siteConfig.url}/products/${product.slug}` },
        ],
      },
      {
        '@type': 'Product',
        name: product.name,
        description: product.shortDescription,
        sku: product.sku,
        mpn: product.mpn,
        brand: { '@type': 'Brand', name: product.brand },
        manufacturer: { '@type': 'Organization', name: product.manufacturer },
        category: product.category,
        offers: {
          '@type': 'Offer',
          availability:
            product.availability === 'in-stock'
              ? 'https://schema.org/InStock'
              : product.availability === 'low-stock'
                ? 'https://schema.org/LimitedAvailability'
                : product.availability === 'out-of-stock'
                  ? 'https://schema.org/OutOfStock'
                  : 'https://schema.org/MadeToOrder',
          url: `${siteConfig.url}/products/${product.slug}`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Top Breadcrumb + Product Identity Box */}
      <section className="bg-background border-b border-border py-6">
        <div className="container-shell">
          <div className="border border-border bg-surface">
            <div className="px-5 py-3 border-b border-border bg-surface-alt">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Products', href: '/products' },
                  { label: product.category, href: `/products?category=${categorySlug}` },
                  { label: product.name },
                ]}
              />
            </div>

            <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="chip chip-dark font-mono">{product.brand}</span>
                  <span className="chip">{product.category}</span>
                  {product.tags.includes('featured') && (
                    <span className="chip chip-accent">Featured</span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.08] text-primary">
                  {product.name}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                  {product.shortDescription}
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-2">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1 rounded-[2px]',
                    availabilityColor
                  )}
                >
                  {availabilityLabel}
                </span>
                <p className="font-mono text-xs text-muted-foreground">
                  SKU: <span className="text-primary font-semibold">{product.sku}</span>
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  MPN: <span className="text-primary font-semibold">{product.mpn}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky RFQ Box */}
      <section className="py-10 lg:py-12 bg-background">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns */}
            <div className="lg:col-span-8 space-y-8">
              {/* Fixed Gallery with relative wrappers */}
              <div className="border border-border bg-surface p-4 sm:p-5">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Product Visuals
                  </h2>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase">
                    Reference Gallery
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-border border border-border">
                  <div className="md:col-span-7 relative aspect-[4/3] bg-surface-alt overflow-hidden">
                    <Image
                      src={productImages[baseIdx]}
                      alt={product.name}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="md:col-span-5 grid grid-cols-2 gap-px bg-border">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="relative aspect-square bg-surface-alt overflow-hidden">
                        <Image
                          src={productImages[(baseIdx + i) % productImages.length]}
                          alt={`${product.name} view ${i}`}
                          fill
                          sizes="(max-width: 768px) 50vw, 18vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description Box */}
              <div className="data-panel">
                <div className="data-panel-head">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Overview &amp; Technical Description
                  </h2>
                </div>
                <div className="data-panel-body">
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-7">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Technical Specifications
                  </h2>
                </div>
                <div className="table-shell">
                  <table>
                    <thead>
                      <tr>
                        <th className="w-2/5">Parameter</th>
                        <th>Specification</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(product.technicalSpecifications).map(([key, value]) => (
                        <tr key={key}>
                          <td className="font-mono text-xs font-semibold text-primary">{key}</td>
                          <td className="text-foreground">{value}</td>
                        </tr>
                      ))}
                      <tr>
                        <td className="font-mono text-xs font-semibold text-primary">Dimensions</td>
                        <td className="text-foreground">{product.dimensions}</td>
                      </tr>
                      <tr>
                        <td className="font-mono text-xs font-semibold text-primary">Weight</td>
                        <td className="text-foreground">{product.weight}</td>
                      </tr>
                      <tr>
                        <td className="font-mono text-xs font-semibold text-primary">Material</td>
                        <td className="text-foreground">{product.material}</td>
                      </tr>
                      <tr>
                        <td className="font-mono text-xs font-semibold text-primary">Country of Origin</td>
                        <td className="text-foreground">{product.countryOfOrigin}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Features & Applications Grid */}
              <div className="grid md:grid-cols-2 gap-px bg-border border border-border">
                <div className="bg-surface p-6">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary mb-4 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-accent" />
                    Key Features
                  </h2>
                  <ul className="space-y-2.5">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-surface p-6">
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary mb-4 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-accent" />
                    Applications
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app, index) => (
                      <span key={index} className="chip text-primary">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Downloads */}
              {product.downloads.length > 0 && (
                <div className="data-panel">
                  <div className="data-panel-head">
                    <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Technical Downloads
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {product.downloads.map((dl, index) => (
                      <a
                        key={index}
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 px-5 py-4 hover:bg-surface-alt transition-colors group"
                      >
                        <div className="w-9 h-9 border border-border bg-background flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-primary group-hover:text-accent truncate">
                            {dl.name}
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">{dl.size}</p>
                        </div>
                        <Download className="h-4 w-4 text-muted group-hover:text-primary shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ */}
              {product.faq.length > 0 && (
                <div className="data-panel">
                  <div className="data-panel-head">
                    <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Product FAQ
                    </h2>
                  </div>
                  <div className="px-5">
                    <Accordion type="single" collapsible className="w-full">
                      {product.faq.map((item, index) => (
                        <AccordionItem key={index} value={`faq-${index}`}>
                          <AccordionTrigger className="text-sm text-primary">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </div>
              )}

              {/* Related Products */}
              {relatedProducts.length > 0 && (
                <div>
                  <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary mb-4">
                    Related Components
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedProducts.map((rp) => (
                      <ProductCard key={rp.id} product={rp} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Columns — Sticky RFQ Desk */}
            <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-5">
              <div className="border border-primary bg-surface">
                <div className="px-5 py-4 bg-surface-dark text-white">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                    Procurement Box
                  </p>
                  <h3 className="text-lg font-bold mt-1">Request a Quote</h3>
                </div>
                <div className="divide-y divide-border">
                  <div className="data-row">
                    <span className="data-label">Availability</span>
                    <span className={cn('font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-[2px]', availabilityColor)}>
                      {availabilityLabel}
                    </span>
                  </div>
                  <div className="data-row">
                    <span className="data-label">SKU</span>
                    <span className="font-mono text-xs font-semibold text-primary">{product.sku}</span>
                  </div>
                  <div className="data-row">
                    <span className="data-label">MPN</span>
                    <span className="font-mono text-xs font-semibold text-primary">{product.mpn}</span>
                  </div>
                  <div className="data-row">
                    <span className="data-label">Brand</span>
                    <span className="data-value">{product.brand}</span>
                  </div>
                  <div className="data-row">
                    <span className="data-label">Category</span>
                    <span className="data-value">{product.category}</span>
                  </div>
                </div>
                <div className="p-5 bg-surface-alt border-t border-border space-y-2.5">
                  <Link
                    href={`/rfq?productName=${encodeURIComponent(product.name)}&productSKU=${encodeURIComponent(product.sku)}`}
                    className="btn-primary w-full justify-between"
                  >
                    <span>Submit RFQ for this Part</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link href="/contact" className="btn-outline w-full justify-center">
                    Ask Technical Question
                  </Link>
                  <p className="font-mono text-[10px] text-center text-muted-foreground pt-1">
                    Typical commercial quote within 4–24 hrs
                  </p>
                </div>
              </div>

              <div className="data-panel">
                <div className="data-panel-head">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Certifications
                  </h4>
                </div>
                <div className="data-panel-body flex flex-wrap gap-1.5">
                  {product.certifications.map((cert) => (
                    <span key={cert} className="chip chip-mono text-primary">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              <div className="data-panel">
                <div className="data-panel-head">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Target Industries
                  </h4>
                </div>
                <div className="data-panel-body flex flex-wrap gap-1.5">
                  {product.industry.map((ind) => (
                    <span key={ind} className="chip">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
