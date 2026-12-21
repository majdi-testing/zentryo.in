import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, MessageCircle, PackageSearch, ShieldCheck, Globe, Clock } from 'lucide-react';
import {
  getBrands,
  getCatalogStats,
  getCategories,
  getCategoryBySlug,
  getCategoryTypes,
  searchCatalog,
} from '@/lib/catalog/db';
import { LiveSearch } from '@/components/search/live-search';
import { CatalogFilters } from '@/components/products/catalog-filters';
import { getCategoryImage } from '@/lib/utils';
import { siteConfig } from '@/config/site';

export const dynamic = 'force-dynamic';

interface SearchParams {
  search?: string;
  brand?: string;
  category?: string;
  type?: string;
  condition?: string;
  sort?: string;
  page?: string;
  limit?: string;
}

interface ProductsPageProps {
  searchParams: Promise<SearchParams>;
}

import { breadcrumbSchema, buildPageMetadata, collectionPageSchema } from '@/lib/seo';

export async function generateMetadata({ searchParams }: ProductsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const stats = getCatalogStats();
  const selectedCat = params.category ? getCategoryBySlug(params.category) : null;
  const isFiltered = Boolean(params.search || params.brand || params.type || params.condition);
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1);

  const title = selectedCat
    ? `${selectedCat.name} Spare Parts — ${selectedCat.count.toLocaleString('en-US')} OEM & Industrial SKUs${page > 1 ? ` (Page ${page})` : ''}`
    : page > 1
      ? `Gas Turbine & Industrial Spare Parts Catalogue — Page ${page}`
      : 'Gas Turbine & Industrial Spare Parts Catalogue — 93,600+ Indexed SKUs';

  const description = selectedCat
    ? `Browse ${selectedCat.count.toLocaleString('en-US')} ${selectedCat.name.toLowerCase()} spare parts across GE, Siemens, ABB, Honeywell, and global OEMs. Filter by part number, brand, condition, or NSN and submit an instant RFQ.`
    : `Search ${stats.productCount.toLocaleString('en-US')} gas turbine, compressor, valve, automation, instrumentation, bearing, and electrical spare parts across ${stats.brandCount.toLocaleString('en-US')} manufacturers. Global export from New Delhi, India.`;

  const canonicalPath = selectedCat
    ? `/products?category=${selectedCat.slug}${page > 1 ? `&page=${page}` : ''}`
    : page > 1
      ? `/products?page=${page}`
      : '/products';

  return buildPageMetadata({
    title,
    description,
    path: canonicalPath,
    noIndex: isFiltered,
    keywords: [
      selectedCat ? `${selectedCat.name.toLowerCase()} spare parts` : 'gas turbine spare parts catalogue',
      selectedCat ? `buy ${selectedCat.name.toLowerCase()} supplier India` : 'search industrial parts by part number',
      'OEM spare parts RFQ',
      'NSN gas turbine parts lookup',
      'GE LM2500 Frame 6B spare parts',
      'Siemens V94.2 turbine replacement parts',
    ],
  });
}

function buildPaginationPages(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | '...')[] = [1];
  const start = Math.max(2, current - 2);
  const end = Math.min(total - 1, current + 2);
  if (start > 2) out.push('...');
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push('...');
  out.push(total);
  return out;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const stats = getCatalogStats();
  const categories = getCategories();
  const brands = getBrands();

  const search = (params.search || '').trim();
  const brand = (params.brand || '').trim();
  const category = (params.category || '').trim();
  const type = (params.type || '').trim();
  const condition = (params.condition || '').trim();
  const sort = (params.sort || 'relevance') as 'relevance' | 'part-asc' | 'part-desc' | 'brand';
  const requestedPage = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const limit = Math.max(12, Math.min(parseInt(params.limit || '24', 10) || 24, 60));

  const selectedCategory = category ? getCategoryBySlug(category) : null;
  const subTypes = selectedCategory ? getCategoryTypes(selectedCategory.slug, 1) : [];
  const selectedType = type ? subTypes.find((t) => t.slug === type) || null : null;

  const result = searchCatalog({
    search: search || undefined,
    brand: brand || undefined,
    category: selectedCategory?.slug || category || undefined,
    type: type || undefined,
    condition: condition || undefined,
    sort,
    page: requestedPage,
    limit,
  });

  const paginationQuery: Record<string, string> = {};
  if (search) paginationQuery.search = search;
  if (brand) paginationQuery.brand = brand;
  if (category) paginationQuery.category = category;
  if (type) paginationQuery.type = type;
  if (condition) paginationQuery.condition = condition;
  if (sort !== 'relevance') paginationQuery.sort = sort;
  if (limit !== 24) paginationQuery.limit = String(limit);

  const pageNumbers = buildPaginationPages(result.page, result.totalPages);
  const startItem = result.total === 0 ? 0 : (result.page - 1) * result.limit + 1;
  const endItem = Math.min(result.page * result.limit, result.total);
  const waDigits = siteConfig.contact.phone.replace(/[^0-9]/g, '').slice(-10);

  const catalogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        ...(selectedCategory
          ? [{ name: selectedCategory.name, path: `/products?category=${selectedCategory.slug}` }]
          : []),
      ]),
      collectionPageSchema({
        name: selectedCategory
          ? `${selectedCategory.name} Spare Parts`
          : 'Gas Turbine & Industrial Spare Parts Catalogue',
        description: selectedCategory?.description || siteConfig.description,
        path: selectedCategory ? `/products?category=${selectedCategory.slug}` : '/products',
        items: result.products.slice(0, 20).map((p) => ({
          name: `${p.brand} ${p.partNumber} ${p.type}`,
          url: `/products/${p.slug}`,
        })),
      }),
    ],
  };

  return (
    <div className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Exact AGO-style Catalogue Hero redesigned in Zentryo Box Architecture */}
      <section className="bg-surface-dark text-white border-b border-border-dark py-8 lg:py-10">
        <div className="container-shell">
          <div className="border border-border-dark bg-surface-dark-alt p-6 sm:p-8 lg:p-10">
            <nav aria-label="Breadcrumb" className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#9ba0a8] flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              {selectedCategory ? (
                <>
                  <Link href="/products" className="hover:text-white">Products</Link>
                  <span>/</span>
                  {selectedType ? (
                    <>
                      <Link href={`/products?category=${selectedCategory.slug}`} className="hover:text-white">
                        {selectedCategory.name}
                      </Link>
                      <span>/</span>
                      <span className="text-accent font-semibold">{selectedType.name}</span>
                    </>
                  ) : (
                    <span className="text-accent font-semibold">{selectedCategory.name}</span>
                  )}
                </>
              ) : (
                <span className="text-accent font-semibold">Products</span>
              )}
            </nav>

            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="section-kicker-dark mb-3">
                  {selectedCategory ? selectedCategory.name : 'Gas Turbine & Industrial Spare Parts Catalogue'}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">
                  {selectedType
                    ? `${selectedType.name} (${result.total.toLocaleString('en-US')})`
                    : selectedCategory
                      ? `${selectedCategory.name} (${result.total.toLocaleString('en-US')})`
                      : `Search ${stats.productCount.toLocaleString('en-US')} indexed parts.`}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#a9aeb7] max-w-2xl leading-relaxed">
                  {selectedCategory
                    ? selectedCategory.description
                    : `Lookup OEM and aftermarket part numbers across ${stats.categoryCount} categories and ${stats.brandCount.toLocaleString('en-US')} manufacturers — turbine spares, automation, bearings, valves, and electrical hardware.`}
                </p>

                <div className="mt-6">
                  <LiveSearch
                    variant="hero"
                    defaultValue={search}
                    categories={categories.map((c) => ({ slug: c.slug, name: c.name, short: c.short }))}
                    categoryDefault={category}
                    placeholder="Search part number (e.g. G61B06, 216A4373P0001, LM2500)..."
                  />
                </div>
              </div>

              <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-px bg-border-dark border border-border-dark">
                {[
                  { icon: Globe, title: 'Global Supply', sub: 'Export-ready dispatch' },
                  { icon: ShieldCheck, title: 'Verified Parts', sub: 'OEM & traceable options' },
                  { icon: Clock, title: 'Fast RFQ Desk', sub: 'Clear quotes & lead time' },
                ].map((item) => (
                  <div key={item.title} className="bg-surface-dark p-3.5 sm:px-4 flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.title}</p>
                      <p className="font-mono text-[10px] text-[#8f949d] truncate hidden sm:block">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Category Pill Bar */}
      <section className="bg-surface border-b border-border">
        <div className="container-shell py-3 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <Link
            href="/products"
            className={`px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] border whitespace-nowrap transition-colors ${
              !selectedCategory ? 'bg-primary text-white border-primary' : 'bg-background text-primary border-border hover:border-primary'
            }`}
          >
            All ({stats.productCount.toLocaleString('en-US')})
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className={`px-3 py-1.5 font-mono text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                selectedCategory?.slug === cat.slug
                  ? 'bg-accent text-white border-accent'
                  : 'bg-background text-primary border-border hover:border-primary'
              }`}
            >
              {cat.short} ({cat.count.toLocaleString('en-US')})
            </Link>
          ))}
        </div>

        {/* Sub-type pills when a category is selected — stays strictly on /products */}
        {selectedCategory && subTypes.length > 0 && (
          <div className="border-t border-border bg-surface-alt/60">
            <div className="container-shell py-2.5 flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground mr-1 shrink-0">
                Type:
              </span>
              <Link
                href={`/products?category=${selectedCategory.slug}`}
                className={`px-2.5 py-1 font-mono text-[10px] font-semibold uppercase border whitespace-nowrap transition-colors ${
                  !type ? 'bg-primary text-white border-primary' : 'bg-surface text-primary border-border hover:border-primary'
                }`}
              >
                All {selectedCategory.short}
              </Link>
              {subTypes.map((st) => (
                <Link
                  key={st.slug}
                  href={`/products?category=${selectedCategory.slug}&type=${st.slug}`}
                  className={`px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap border transition-colors ${
                    type === st.slug
                      ? 'bg-accent text-white border-accent'
                      : 'bg-surface text-primary border-border hover:border-primary'
                  }`}
                >
                  {st.name} ({st.count.toLocaleString('en-US')})
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Main 3-column AGO-style Workspace: Filters | Results Grid | Quote Card */}
      <section className="py-8 lg:py-10">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_270px] gap-6 items-start">
            {/* LEFT Filter Sidebar */}
            <div className="lg:sticky lg:top-32">
              <CatalogFilters
                brands={brands}
                categories={categories}
                search={search}
                brand={brand}
                category={category}
                condition={condition}
                sort={sort}
              />
            </div>

            {/* CENTER Results Grid */}
            <div className="min-w-0 space-y-5">
              {/* Toolbar */}
              <div className="border border-border bg-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted-foreground tabular-nums">
                  {result.total > 0 ? (
                    <>
                      Showing <span className="font-bold text-primary">{startItem.toLocaleString('en-US')}–{endItem.toLocaleString('en-US')}</span> of{' '}
                      <span className="font-bold text-primary">{result.total.toLocaleString('en-US')}</span> parts
                    </>
                  ) : (
                    '0 matching parts'
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {search && <span className="chip chip-accent">Search: {search}</span>}
                  {brand && <span className="chip chip-accent">Brand: {brand}</span>}
                  {category && <span className="chip chip-accent">Category: {category}</span>}
                  {type && <span className="chip chip-accent">Type: {type}</span>}
                  <Link href="/part-numbers" className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent">
                    A–Z Index →
                  </Link>
                </div>
              </div>

              {result.products.length > 0 ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-px bg-border border border-border">
                  {result.products.map((product) => {
                    return (
                      <article
                        key={product.slug}
                        className="group bg-surface flex flex-col hover:bg-surface-alt/60 transition-colors"
                      >
                        <Link href={`/products/${product.slug}`} className="block">
                          <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-alt">
                            <Image
                              src={getCategoryImage(product.categorySlug)}
                              alt={`${product.brand} ${product.partNumber}`}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 22vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                            <span className="absolute top-2 left-2 bg-surface-dark text-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]">
                              {product.brand}
                            </span>
                            {product.nsn && (
                              <span className="absolute top-2 right-2 bg-accent text-white px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase">
                                NSN
                              </span>
                            )}
                          </div>
                        </Link>

                        <div className="p-4 flex-1 flex flex-col">
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground truncate">
                            {product.type}
                          </span>
                          <Link href={`/products/${product.slug}`}>
                            <h2 className="mt-1 font-mono text-sm font-bold text-primary group-hover:text-accent transition-colors truncate">
                              {product.partNumber}
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-5">
                              {product.displayTitle}
                            </p>
                          </Link>
                          <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground">
                            <span className="truncate">{product.category}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-px bg-border border-t border-border">
                          <Link
                            href={`/products/${product.slug}`}
                            className="bg-background hover:bg-primary hover:text-white px-3 py-2.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-primary transition-colors"
                          >
                            Details
                          </Link>
                          <Link
                            href={`/rfq?productName=${encodeURIComponent(product.displayTitle)}&productSKU=${encodeURIComponent(product.partNumber)}`}
                            className="bg-surface hover:bg-accent hover:text-white px-3 py-2.5 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-accent transition-colors"
                          >
                            Quote →
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-state">
                  <PackageSearch className="h-10 w-10 text-muted mx-auto" />
                  <h3>No exact match in indexed catalogue</h3>
                  <p>
                    We can still source <strong className="text-primary">{search || 'your required part'}</strong> through our global OEM &amp; surplus network.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 justify-center">
                    <Link
                      href={`/rfq?productName=${encodeURIComponent(search)}&productSKU=${encodeURIComponent(search)}`}
                      className="btn-primary"
                    >
                      Request Sourcing Quote
                    </Link>
                    <Link href="/products" className="btn-outline">
                      Reset Filters
                    </Link>
                  </div>
                </div>
              )}

              {/* Smart Ellipsis Pagination */}
              {result.totalPages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="border border-border bg-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    Page <strong className="text-primary">{result.page}</strong> of{' '}
                    <strong className="text-primary">{result.totalPages.toLocaleString('en-US')}</strong>
                  </span>
                  <div className="flex flex-wrap items-center gap-1">
                    {result.page > 1 && (
                      <Link
                        href={{ pathname: '/products', query: { ...paginationQuery, page: String(result.page - 1) } }}
                        className="h-8 px-3 border border-border bg-surface hover:border-primary flex items-center font-mono text-[11px] font-semibold text-primary"
                      >
                        ← Prev
                      </Link>
                    )}
                    {pageNumbers.map((p, idx) =>
                      p === '...' ? (
                        <span key={`e-${idx}`} className="h-8 w-8 flex items-center justify-center font-mono text-xs text-muted">
                          …
                        </span>
                      ) : (
                        <Link
                          key={p}
                          href={{ pathname: '/products', query: { ...paginationQuery, page: String(p) } }}
                          aria-current={p === result.page ? 'page' : undefined}
                          className={`h-8 min-w-8 px-2 border flex items-center justify-center font-mono text-[11px] font-semibold tabular-nums ${
                            p === result.page
                              ? 'bg-primary text-white border-primary'
                              : 'bg-surface text-primary border-border hover:border-primary'
                          }`}
                        >
                          {p}
                        </Link>
                      )
                    )}
                    {result.page < result.totalPages && (
                      <Link
                        href={{ pathname: '/products', query: { ...paginationQuery, page: String(result.page + 1) } }}
                        className="h-8 px-3 border border-border bg-surface hover:border-primary flex items-center font-mono text-[11px] font-semibold text-primary"
                      >
                        Next →
                      </Link>
                    )}
                  </div>
                </nav>
              )}
            </div>

            {/* RIGHT Sticky Quote Card (exact AGO Aviation sidebar desk) */}
            <aside className="lg:sticky lg:top-32 space-y-4">
              <div className="border border-border-dark bg-surface-dark text-white overflow-hidden">
                <div className="relative h-36 overflow-hidden border-b border-border-dark">
                  <Image
                    src="/images/catalog/supply-warehouse.jpg"
                    alt="Zentryo industrial procurement warehouse desk"
                    fill
                    sizes="270px"
                    className="object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111316] to-transparent" />
                </div>
                <div className="p-5">
                  <span className="block w-8 h-[2px] bg-accent mb-3" />
                  <h2 className="text-xl font-bold leading-tight text-white">
                    Can&apos;t find the part you need?
                  </h2>
                  <p className="mt-2.5 text-xs leading-6 text-[#a9aeb7]">
                    Share your part number, BOM, or nameplate photo. Our sourcing desk confirms stock, condition, and lead time quickly.
                  </p>
                  <div className="mt-5 space-y-2">
                    <Link href="/rfq" className="btn-primary w-full justify-between text-xs">
                      <span className="inline-flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5" /> Send Requirement
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/91${waDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-dark w-full justify-between text-xs"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-border bg-surface p-4 space-y-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Quick Directories
                </p>
                <Link href="/part-numbers" className="block text-xs font-bold text-primary hover:text-accent py-1">
                  A–Z Part Number Index →
                </Link>
                <Link href="/categories" className="block text-xs font-bold text-primary hover:text-accent py-1">
                  Browse All {stats.categoryCount} Categories →
                </Link>
                <Link href="/brands" className="block text-xs font-bold text-primary hover:text-accent py-1">
                  Browse {stats.brandCount.toLocaleString('en-US')} Brands →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Rich AEO / GEO Procurement & Technical Guide Box */}
      <section className="border-t border-border bg-surface py-12">
        <div className="container-shell">
          <div className="grid lg:grid-cols-12 gap-px bg-border border border-border">
            <div className="lg:col-span-5 bg-surface-dark text-white p-7 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <p className="section-kicker-dark mb-3">Procurement Guide</p>
                <h2 className="text-2xl font-bold tracking-[-0.025em] text-white">
                  {selectedCategory
                    ? `Sourcing ${selectedCategory.name} by Part Number`
                    : 'Sourcing Gas Turbine & Industrial Spares Globally'}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#a9aeb7] leading-6">
                {stats.productCount.toLocaleString('en-US')} indexed OEM and aftermarket part numbers from{' '}
                {stats.brandCount.toLocaleString('en-US')} manufacturers including GE, Siemens, Pratt &amp; Whitney, Flender, ABB, Honeywell, Woodward, and SKF.
              </p>
            </div>
            <div className="lg:col-span-7 bg-surface p-7 sm:p-8 grid sm:grid-cols-2 gap-6 text-sm text-muted-foreground leading-6">
              <div>
                <h3 className="font-bold text-primary mb-2">Exact Part &amp; NSN Verification</h3>
                <p className="text-xs leading-6">
                  Search directly by OEM part number, MPN, keyword, or National Stock Number (NSN). For critical hot-gas-path or rotating assemblies, share equipment model and nameplate photo for cross-reference confirmation before ordering.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-2">Condition, Certificates &amp; Incoterms</h3>
                <p className="text-xs leading-6">
                  Depending on stock lot, quotes cover New (OEM / factory surplus) and overhauled/serviceable options. Export shipments from New Delhi include commercial invoices, packing lists, and EXW, FOB, CIF, or DDP freight options.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
