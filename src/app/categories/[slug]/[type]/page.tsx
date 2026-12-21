import { permanentRedirect } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string; type: string }>;
  searchParams: Promise<{ brand?: string; search?: string; page?: string }>;
}

export default async function CategoryTypeRedirectPage({ params, searchParams }: Props) {
  const { slug, type } = await params;
  const sp = await searchParams;
  const qs = new URLSearchParams();
  qs.set('category', slug);
  qs.set('type', type);
  if (sp.brand) qs.set('brand', sp.brand);
  if (sp.search) qs.set('search', sp.search);
  if (sp.page && sp.page !== '1') qs.set('page', sp.page);
  permanentRedirect(`/products?${qs.toString()}`);
}
