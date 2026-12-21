import { siteConfig } from '@/config/site';
import { getBrands, getCatalogStats, getProductSlugsChunk } from '@/lib/catalog/db';
import { getIndustries } from '@/lib/data-service';
import { getBlogPosts, getServices, getSolutions } from '@/lib/repository';
import { getCategoryImage } from '@/lib/utils';

export const PRODUCTS_PER_SITEMAP = 10_000;
const baseUrl = siteConfig.url;

export interface SitemapEntry {
  url: string;
  lastModified: string;
  changeFrequency?: string;
  priority?: number;
  images?: string[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absoluteImage(img: string): string {
  if (/^https?:\/\//i.test(img)) return img;
  return `${baseUrl}${img.startsWith('/') ? '' : '/'}${img}`;
}

export function getSitemapChunkIds(): number[] {
  const { productCount } = getCatalogStats();
  const productChunks = Math.ceil(productCount / PRODUCTS_PER_SITEMAP);
  return Array.from({ length: productChunks + 1 }, (_, i) => i);
}

export async function getNonProductSitemapEntries(): Promise<SitemapEntry[]> {
  const now = new Date().toISOString();

  const staticPaths: { path: string; priority: number; freq: string }[] = [
    { path: '', priority: 1.0, freq: 'daily' },
    { path: '/products', priority: 0.95, freq: 'daily' },
    { path: '/categories', priority: 0.85, freq: 'weekly' },
    { path: '/brands', priority: 0.85, freq: 'weekly' },
    { path: '/part-numbers', priority: 0.8, freq: 'weekly' },
    { path: '/industries', priority: 0.8, freq: 'weekly' },
    { path: '/solutions', priority: 0.8, freq: 'weekly' },
    { path: '/services', priority: 0.8, freq: 'weekly' },
    { path: '/about', priority: 0.75, freq: 'monthly' },
    { path: '/blog', priority: 0.8, freq: 'weekly' },
    { path: '/rfq', priority: 0.9, freq: 'monthly' },
    { path: '/contact', priority: 0.85, freq: 'monthly' },
    { path: '/resources', priority: 0.7, freq: 'monthly' },
    { path: '/downloads', priority: 0.7, freq: 'monthly' },
    { path: '/certificates', priority: 0.7, freq: 'monthly' },
    { path: '/faq', priority: 0.75, freq: 'monthly' },
    { path: '/privacy', priority: 0.3, freq: 'yearly' },
    { path: '/terms', priority: 0.3, freq: 'yearly' },
  ];

  const entries: SitemapEntry[] = staticPaths.map((s) => ({
    url: `${baseUrl}${s.path}`,
    lastModified: now,
    changeFrequency: s.freq,
    priority: s.priority,
  }));

  // Canonical brand pages
  for (const b of getBrands()) {
    entries.push({
      url: `${baseUrl}/brands/${b.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  // Industries, Services, Solutions, Blog
  const [industries, services, solutions, posts] = await Promise.all([
    getIndustries(),
    getServices(),
    getSolutions(),
    getBlogPosts(),
  ]);

  for (const i of industries) {
    entries.push({
      url: `${baseUrl}/industries/${i.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }
  for (const s of services) {
    entries.push({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }
  for (const sol of solutions) {
    entries.push({
      url: `${baseUrl}/solutions/${sol.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }
  for (const p of posts) {
    entries.push({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: p.publishedAt || now,
      changeFrequency: 'monthly',
      priority: 0.65,
    });
  }

  return entries;
}

export function getProductSitemapEntries(chunkId: number): SitemapEntry[] {
  const now = new Date().toISOString();
  const offset = (chunkId - 1) * PRODUCTS_PER_SITEMAP;
  const rows = getProductSlugsChunk(PRODUCTS_PER_SITEMAP, offset);

  return rows.map((r) => ({
    url: `${baseUrl}/products/${r.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: r.tier === 'A' ? 0.8 : 0.6,
    images: r.tier === 'A' ? [absoluteImage(getCategoryImage(r.categorySlug))] : undefined,
  }));
}

export function renderSitemapIndex(ids: number[]): string {
  const now = new Date().toISOString();
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...ids.map(
      (id) =>
        `  <sitemap><loc>${escapeXml(`${baseUrl}/sitemap/${id}.xml`)}</loc><lastmod>${now}</lastmod></sitemap>`
    ),
    '</sitemapindex>',
  ].join('\n');
}

export function renderUrlset(entries: SitemapEntry[]): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries.flatMap((entry) => {
      const imgs = (entry.images ?? []).map(
        (img) => `    <image:image><image:loc>${escapeXml(img)}</image:loc></image:image>`
      );
      return [
        '  <url>',
        `    <loc>${escapeXml(entry.url)}</loc>`,
        `    <lastmod>${escapeXml(entry.lastModified)}</lastmod>`,
        ...(entry.changeFrequency ? [`    <changefreq>${entry.changeFrequency}</changefreq>`] : []),
        ...(entry.priority !== undefined ? [`    <priority>${entry.priority.toFixed(2)}</priority>`] : []),
        ...imgs,
        '  </url>',
      ];
    }),
    '</urlset>',
  ].join('\n');
}
