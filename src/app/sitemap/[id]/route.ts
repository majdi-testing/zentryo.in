import { NextResponse } from 'next/server';
import {
  getNonProductSitemapEntries,
  getProductSitemapEntries,
  getSitemapChunkIds,
  renderUrlset,
} from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await context.params;
  const clean = rawId.replace(/\.xml$/i, '');
  if (!/^\d+$/.test(clean)) {
    return new NextResponse('Invalid sitemap chunk', { status: 404 });
  }
  const chunkId = parseInt(clean, 10);
  const validIds = getSitemapChunkIds();
  if (!validIds.includes(chunkId)) {
    return new NextResponse('Sitemap chunk not found', { status: 404 });
  }

  const entries =
    chunkId === 0
      ? await getNonProductSitemapEntries()
      : getProductSitemapEntries(chunkId);

  const xml = renderUrlset(entries);
  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
