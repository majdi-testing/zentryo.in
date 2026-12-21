import type { ExternalProduct } from '@/types';
import { inferCategory } from '../normalizer';

const FALLBACK_IMAGES = [
  '/images/catalog/turbine-parts.jpg',
  '/images/catalog/compressors-pumps.jpg',
  '/images/catalog/valves-actuators.jpg',
  '/images/catalog/instrumentation.jpg',
  '/images/catalog/seals-filters.jpg',
  '/images/catalog/piping-fittings.jpg',
  '/images/catalog/industrial-gears.jpg',
  '/images/catalog/electrical-switchgear.jpg',
];

const BRANDS = [
  'Premium Industrial', 'IndustrialPro', 'HeavyDuty Industries',
  'CertTech Manufacturing', 'Value Industrial Supply', 'Global Components Inc.',
  'Industrial Solutions Co.', 'Precision Parts Ltd.',
];

function generateFallbackProducts(query: string): ExternalProduct[] {
  const category = inferCategory(query);
  const templates = [
    `${query} - Industrial Grade Heavy Duty`,
    `${query} - OEM Specification`,
    `${query} - Premium Series`,
    `${query} - Certified Quality`,
    `${query} - Standard Duty`,
    `${query} - High Performance`,
    `${query} - Economy Range`,
    `${query} - Professional Series`,
  ];

  return templates.map((name, i) => {
    const id = `fallback-${i}-${Buffer.from(name).toString('base64').slice(0, 8).toLowerCase()}`;
    return {
      id,
      slug: `external-${id}`,
      name,
      brand: BRANDS[i % BRANDS.length],
      description: `High-quality ${query} suitable for industrial applications. Manufactured to international standards with full quality certification.`,
      shortDescription: `High-quality ${query} suitable for industrial applications.`,
      imageUrl: FALLBACK_IMAGES[i % FALLBACK_IMAGES.length],
      category,
      sourceUrl: '#',
      source: 'fallback' as const,
      availability: 'subject-to-confirmation' as const,
      sku: `EXT-FB-${String(i + 1).padStart(3, '0')}`,
      tags: [category, query],
      isExternal: true as const,
    };
  });
}

export function getFallbackProducts(query: string, page: number): ExternalProduct[] {
  const pool = generateFallbackProducts(query);
  const perPage = 8;
  const start = (page - 1) * perPage;
  return pool.slice(start, start + perPage);
}

export function getFallbackTotalPages(): number {
  return 5;
}
