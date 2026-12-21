'use client';

import { useState, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { ProductGrid } from '@/components/products/product-grid';
import { ProductFilters } from '@/components/products/product-filters';
import { ProductPagination } from '@/components/products/product-pagination';
import { ExternalResults } from '@/components/search/external-results';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Category, Brand, PaginatedResponse, Product } from '@/types';

interface ProductListingContentProps {
  initialProducts: PaginatedResponse<Product>;
  categories: Category[];
  brands: Brand[];
}

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'alphabetical', label: 'Alphabetical (A–Z)' },
  { value: 'newest', label: 'Newest First' },
];

export function ProductListingContent({
  initialProducts,
  categories,
  brands,
}: ProductListingContentProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const currentPage = parseInt(searchParams.get('page') ?? '1', 10);
  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || '';
  const brandFilter = searchParams.get('brand') || '';
  const availabilityFilter = searchParams.get('availability') || '';
  const currentSort = searchParams.get('sort') || 'popular';

  const externalQuery = searchQuery || categoryFilter.replace(/-/g, ' ');

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === '' || value === 'popular') {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      params.set('page', '1');
      const qs = params.toString();
      router.push(qs ? `/products?${qs}` : '/products', { scroll: false });
    },
    [router, searchParams]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery) count++;
    if (categoryFilter) count += categoryFilter.split(',').length;
    if (brandFilter) count += brandFilter.split(',').length;
    if (availabilityFilter) count++;
    return count;
  }, [searchQuery, categoryFilter, brandFilter, availabilityFilter]);

  const getCategoryName = useCallback(
    (slug: string) => categories.find((c) => c.slug === slug)?.name || slug,
    [categories]
  );
  const getBrandName = useCallback(
    (slug: string) => brands.find((b) => b.slug === slug)?.name || slug,
    [brands]
  );

  const filterPills = useMemo(() => {
    const pills: { label: string; onRemove: () => void }[] = [];
    if (searchQuery) {
      pills.push({ label: `Search: "${searchQuery}"`, onRemove: () => updateParams({ search: null }) });
    }
    if (categoryFilter) {
      categoryFilter.split(',').forEach((slug) => {
        pills.push({
          label: getCategoryName(slug),
          onRemove: () => {
            const next = categoryFilter.split(',').filter((s) => s !== slug);
            updateParams({ category: next.length > 0 ? next.join(',') : null });
          },
        });
      });
    }
    if (brandFilter) {
      brandFilter.split(',').forEach((slug) => {
        pills.push({
          label: getBrandName(slug),
          onRemove: () => {
            const next = brandFilter.split(',').filter((s) => s !== slug);
            updateParams({ brand: next.length > 0 ? next.join(',') : null });
          },
        });
      });
    }
    if (availabilityFilter) {
      pills.push({
        label: availabilityFilter.replace(/-/g, ' '),
        onRemove: () => updateParams({ availability: null }),
      });
    }
    return pills;
  }, [searchQuery, categoryFilter, brandFilter, availabilityFilter, getCategoryName, getBrandName, updateParams]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-6 items-start">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:sticky lg:top-32 max-h-[calc(100vh-9rem)] overflow-y-auto">
        <ProductFilters categories={categories} brands={brands} />
      </div>

      {/* Main Column */}
      <div className="space-y-5 min-w-0">
        {/* Boxed Toolbar */}
        <div className="border border-border bg-surface p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <div className="lg:hidden">
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <button type="button" className="btn-outline h-9 px-3 text-xs">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="bg-accent text-white font-mono text-[10px] px-1.5 py-0.5 leading-none">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm overflow-y-auto bg-background">
                  <SheetHeader className="mb-4">
                    <SheetTitle className="font-mono text-xs uppercase tracking-[0.12em]">
                      Filters
                    </SheetTitle>
                  </SheetHeader>
                  <ProductFilters categories={categories} brands={brands} />
                </SheetContent>
              </Sheet>
            </div>

            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              <span className="font-semibold text-primary">{initialProducts.total}</span> product
              {initialProducts.total !== 1 ? 's' : ''}
              {searchQuery && <span> for “{searchQuery}”</span>}
            </p>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <Select
              value={currentSort}
              onValueChange={(value) => updateParams({ sort: value === 'popular' ? null : value })}
            >
              <SelectTrigger className="h-9 text-xs w-[165px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value} className="text-xs">
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-px bg-border border border-border">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`h-9 w-9 flex items-center justify-center transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-primary hover:bg-surface-alt'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`h-9 w-9 flex items-center justify-center transition-colors ${
                  viewMode === 'list'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-primary hover:bg-surface-alt'
                }`}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active filter pills */}
        {filterPills.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {filterPills.map((pill, i) => (
              <span key={i} className="chip chip-accent pr-1.5">
                {pill.label}
                <button
                  type="button"
                  onClick={pill.onRemove}
                  className="ml-1 hover:text-primary transition-colors"
                  aria-label={`Remove ${pill.label} filter`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={() => router.push('/products')}
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground hover:text-accent px-2"
            >
              Clear all
            </button>
          </div>
        )}

        <ProductGrid
          products={initialProducts.data}
          viewMode={viewMode}
          hideEmptyState={initialProducts.data.length === 0 && !!externalQuery}
        />

        <ProductPagination
          currentPage={currentPage}
          totalPages={initialProducts.totalPages}
          total={initialProducts.total}
          limit={initialProducts.limit}
        />

        {externalQuery && <ExternalResults query={externalQuery} />}
      </div>
    </div>
  );
}
