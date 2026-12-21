import { NextResponse } from 'next/server';
import { typeaheadSearch } from '@/lib/catalog/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const query = (new URL(request.url).searchParams.get('q') || '')
    .replace(/\s+/g, ' ')
    .trim();

  const payload = typeaheadSearch(query);

  return NextResponse.json(payload, {
    headers: { 'Cache-Control': 'public, max-age=60' },
  });
}
