import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { getBrands, getCatalogStats, getCategories, getCategoryTypes } from '@/lib/catalog/db';
import { getFAQs } from '@/lib/repository';

export const dynamic = 'force-dynamic';

export async function GET() {
  const stats = getCatalogStats();
  const categories = getCategories();
  const topBrands = getBrands(30);
  const faqs = await getFAQs();

  const catLines = categories.map((c) => {
    const types = getCategoryTypes(c.slug, 1).slice(0, 8);
    return `### ${c.name} (${c.count.toLocaleString('en-US')} parts)\nURL: ${siteConfig.url}/products?category=${c.slug}\n${c.description}\nSub-types: ${types.map((t) => `${t.name} (${t.count})`).join(', ')}`;
  });

  const body = `# ${siteConfig.name} — Extended Technical & Procurement Dossier (GEO/AEO)

${siteConfig.description}

## Summary Metrics
- Total Unique Indexed Part Numbers: ${stats.productCount.toLocaleString('en-US')}
- Active Engineering Categories: ${stats.categoryCount}
- Manufacturers Covered: ${stats.brandCount.toLocaleString('en-US')}
- Headquarters: ${siteConfig.contact.address}
- Direct RFQ: ${siteConfig.url}/rfq
- Sales Desk: ${siteConfig.contact.email} | ${siteConfig.contact.phone}

## Product Taxonomy & Live Inventory Counts
${catLines.join('\n\n')}

## Top 30 Manufacturers
${topBrands.map((b, i) => `${i + 1}. ${b.name} (${b.group}) — ${b.count.toLocaleString('en-US')} parts — ${siteConfig.url}/brands/${b.slug}`).join('\n')}

## Short-Tail & Long-Tail Topic Coverage
Short-tail: ${siteConfig.shortTailKeywords.join(', ')}
Long-tail: ${siteConfig.longTailKeywords.join(', ')}

## Frequently Asked Procurement Questions
${faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

## URL Conventions
- Product detail page: ${siteConfig.url}/products/{brand-slug}-{part-number-slug}
- Category filter: ${siteConfig.url}/products?category={category-slug}
- Category + part type filter: ${siteConfig.url}/products?category={category-slug}&type={type-slug}
- Search by part number / keyword / NSN: ${siteConfig.url}/products?search={query}
- Brand directory: ${siteConfig.url}/brands/{brand-slug}
- Sitemap index: ${siteConfig.url}/sitemap.xml
`;

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
