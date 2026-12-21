import { NextResponse } from 'next/server';
import { getSitemapChunkIds, renderSitemapIndex } from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET() {
  const ids = getSitemapChunkIds();
  const xml = renderSitemapIndex(ids);
  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
