import Image from 'next/image';
import Link from 'next/link';
import { Package, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { productImages, getImageIndex } from '@/lib/utils';
import { PageHero } from '@/components/layout/page-hero';
import { ExternalResults } from '@/components/search/external-results';
import { getProductsByCatalog } from '@/lib/data-service';
import type { ProductCategoryDef, ProductSubcategoryDef } from '@/lib/product-catalog';

interface CatalogListingContentProps {
  category: ProductCategoryDef;
  subcategory?: ProductSubcategoryDef;
  page?: number;
}

export async function CatalogListingContent({
  category,
  subcategory,
  page = 1,
}: CatalogListingContentProps) {
  const limit = siteConfig.productsPerPage;
  const productsResult = await getProductsByCatalog(
    subcategory?.dataCategories ?? category.dataCategories,
    subcategory?.dataSubcategories,
    page,
    limit
  );

  const isSubcategory = !!subcategory;
  const title = subcategory ? subcategory.name : category.name;
  const description = subcategory?.description ?? category.description;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${title} | ${siteConfig.name}`,
    description,
    url: `${siteConfig.url}/products/${category.slug}${subcategory ? `/${subcategory.slug}` : ''}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: productsResult.total,
      itemListElement: productsResult.data.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Product', name: p.name, url: `${siteConfig.url}/products/${p.slug}` },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={isSubcategory ? `Category / ${category.name}` : 'Product Category'}
        title={title}
        description={description}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: category.name, href: `/products/${category.slug}` },
          ...(subcategory ? [{ label: subcategory.name }] : []),
        ]}
        meta={
          <>
            <span className="hero-chip hero-chip-strong hero-chip-mono">
              {productsResult.total.toLocaleString()} items
            </span>
            <span className="hero-chip">{category.subcategories.length} subcategories</span>
          </>
        }
      />

      {/* Subcategory navigation bar */}
      <section className="border-b border-border bg-surface">
        <div className="container-shell py-3.5 flex flex-wrap items-center gap-2">
          {!isSubcategory &&
            category.subcategories.map((sub) => (
              <Link
                key={sub.slug}
                href={`/products/${category.slug}/${sub.slug}`}
                className="chip hover:border-primary hover:text-primary transition-colors"
              >
                {sub.name}
              </Link>
            ))}
          {isSubcategory && (
            <Link
              href={`/products/${category.slug}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All {category.name}
            </Link>
          )}
        </div>
      </section>

      <section className="section-shell">
        <div className="container-shell">
          {productsResult.data.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-border">
                <p className="font-mono text-xs text-muted-foreground">
                  Showing <span className="text-primary font-semibold">{productsResult.data.length}</span> of{' '}
                  <span className="text-primary font-semibold">{productsResult.total.toLocaleString()}</span> items
                </p>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
                >
                  Open full filters <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border border border-border">
                {productsResult.data.map((product) => {
                  const imgIdx = getImageIndex(product.name);
                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="group bg-surface flex flex-col hover:bg-surface-alt/60 transition-colors"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-surface-alt">
                        <Image
                          src={productImages[imgIdx]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-surface-dark text-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                          {product.brand}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-[15px] font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="font-mono text-[10px] text-muted-foreground mt-1.5">
                          SKU: {product.sku}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-2 flex-1 leading-relaxed">
                          {product.shortDescription}
                        </p>
                      </div>
                      <div className="px-5 py-3 border-t border-border bg-surface-alt group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em]">
                          {product.availability.replace(/-/g, ' ')}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {productsResult.totalPages > 1 && (
                <div className="mt-8 border border-border bg-surface px-5 py-3.5 flex items-center justify-between">
                  <p className="font-mono text-xs text-muted-foreground tabular-nums">
                    Page {productsResult.page} of {productsResult.totalPages}
                  </p>
                  <div className="flex gap-2">
                    {productsResult.hasPrevPage && (
                      <Link
                        href={`/products/${category.slug}${subcategory ? `/${subcategory.slug}` : ''}?page=${productsResult.page - 1}`}
                        className="btn-outline py-1.5 px-3 text-xs"
                      >
                        Previous
                      </Link>
                    )}
                    {productsResult.hasNextPage && (
                      <Link
                        href={`/products/${category.slug}${subcategory ? `/${subcategory.slug}` : ''}?page=${productsResult.page + 1}`}
                        className="btn-dark py-1.5 px-3 text-xs"
                      >
                        Next
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="empty-state">
              <Package className="h-10 w-10 text-muted mx-auto" />
              <h3>No direct catalog items yet</h3>
              <p>Browse our full catalogue or review network-sourced items below.</p>
              <Link href="/products" className="btn-primary mt-5">
                Browse All Products
              </Link>
            </div>
          )}

          <div className="mt-12">
            <ExternalResults query={title} />
          </div>
        </div>
      </section>
    </>
  );
}
