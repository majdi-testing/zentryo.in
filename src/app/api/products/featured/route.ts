import { NextResponse } from 'next/server';
import { getFeaturedProducts } from '@/lib/catalog/db';
import { getCategoryImage } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  const products = getFeaturedProducts(12).map((p) => ({
    id: String(p.id),
    slug: p.slug,
    sku: p.partNumber,
    name: p.displayTitle,
    brand: p.brand,
    category: p.category,
    categorySlug: p.categorySlug,
    shortDescription: p.description || `${p.brand} ${p.partNumber} ${p.type} spare part.`,
    availability: p.availability.toLowerCase().includes('in stock') ? 'in-stock' : 'made-to-order',
    image: getCategoryImage(p.categorySlug),
  }));
  return NextResponse.json(products);
}
