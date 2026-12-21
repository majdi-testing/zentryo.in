'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { Category, Brand, AvailabilityStatus } from '@/types';

interface ProductFiltersProps {
  categories: Category[];
  brands: Brand[];
}

const availabilityOptions: { value: AvailabilityStatus; label: string }[] = [
  { value: 'in-stock', label: 'In Stock' },
  { value: 'low-stock', label: 'Low Stock' },
  { value: 'out-of-stock', label: 'Out of Stock' },
  { value: 'made-to-order', label: 'Made to Order' },
];

export function ProductFilters({ categories, brands }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') ?? '');
  const searchTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  const selectedCategories = useMemo(
    () => searchParams.get('category')?.split(',').filter(Boolean) ?? [],
    [searchParams]
  );
  const selectedBrands = useMemo(
    () => searchParams.get('brand')?.split(',').filter(Boolean) ?? [],
    [searchParams]
  );
  const selectedAvailability = searchParams.get('availability') ?? '';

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

  const debouncedSearch = useCallback(
    (value: string) => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
      searchTimeout.current = setTimeout(() => {
        updateParams({ search: value || null });
      }, 300);
    },
    [updateParams]
  );

  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    debouncedSearch(value);
  };

  const toggleFilter = (key: string, current: string[], value: string) => {
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    updateParams({ [key]: next.length > 0 ? next.join(',') : null });
  };

  const clearFilters = () => {
    setSearch('');
    router.push('/products', { scroll: false });
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedAvailability !== '' ||
    search !== '';

  return (
    <aside className="border border-border bg-surface">
      <div className="px-4 py-3.5 bg-surface-alt border-b border-border flex items-center justify-between">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
          Filter Index
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
          >
            <X className="h-3 w-3" /> Reset
          </button>
        )}
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border">
        <label className="field-label" htmlFor="filter-search">Keyword / SKU</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
          <input
            id="filter-search"
            placeholder="Filter catalogue..."
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="field-control h-9 pl-9 text-xs"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="p-4 border-b border-border">
        <h3 className="field-label mb-3">Category</h3>
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <Label
              key={cat.id}
              className="flex items-center gap-2.5 text-xs font-medium text-primary cursor-pointer py-0.5 hover:text-accent transition-colors"
            >
              <Checkbox
                checked={selectedCategories.includes(cat.slug)}
                onCheckedChange={() => toggleFilter('category', selectedCategories, cat.slug)}
              />
              <span className="flex-1 truncate">{cat.name}</span>
              <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                {cat.productCount}
              </span>
            </Label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="p-4 border-b border-border">
        <h3 className="field-label mb-3">Manufacturer</h3>
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {brands.map((brand) => (
            <Label
              key={brand.id}
              className="flex items-center gap-2.5 text-xs font-medium text-primary cursor-pointer py-0.5 hover:text-accent transition-colors"
            >
              <Checkbox
                checked={selectedBrands.includes(brand.slug)}
                onCheckedChange={() => toggleFilter('brand', selectedBrands, brand.slug)}
              />
              <span className="flex-1 truncate">{brand.name}</span>
              <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                {brand.productCount}
              </span>
            </Label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="p-4">
        <h3 className="field-label mb-3">Availability</h3>
        <div className="space-y-2">
          {availabilityOptions.map((opt) => (
            <Label
              key={opt.value}
              className="flex items-center gap-2.5 text-xs font-medium text-primary cursor-pointer py-0.5 hover:text-accent transition-colors"
            >
              <Checkbox
                checked={selectedAvailability === opt.value}
                onCheckedChange={(checked) =>
                  updateParams({ availability: checked ? opt.value : null })
                }
              />
              <span>{opt.label}</span>
            </Label>
          ))}
        </div>
      </div>
    </aside>
  );
}
