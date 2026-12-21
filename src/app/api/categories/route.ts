import { NextResponse } from 'next/server';
import { getCategories } from '@/lib/catalog/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const categories = getCategories().map((c) => ({
    slug: c.slug,
    name: c.name,
    short: c.short,
    description: c.description,
    productCount: c.count,
  }));
  return NextResponse.json(categories);
}
