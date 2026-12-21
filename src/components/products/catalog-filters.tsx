'use client';

import { useRef } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import Link from 'next/link';

interface Option {
  slug: string;
  name: string;
  count: number;
}

interface CatalogFiltersProps {
  brands: Option[];
  categories: Option[];
  search: string;
  brand: string;
  category: string;
  condition: string;
  sort: string;
  basePath?: string;
}

export function CatalogFilters({
  brands,
  categories,
  search,
  brand,
  category,
  condition,
  sort,
  basePath = '/products',
}: CatalogFiltersProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const submit = () => formRef.current?.requestSubmit();
  const hasFilters = Boolean(search || brand || category || condition || (sort && sort !== 'relevance'));

  return (
    <form ref={formRef} action={basePath} method="GET" className="border border-border bg-surface">
      <div className="px-4 py-3.5 bg-surface-alt border-b border-border flex items-center justify-between">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary flex items-center gap-2">
          <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
          Filter Products
        </h3>
        {hasFilters && (
          <Link
            href={basePath}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
          >
            <X className="h-3 w-3" /> Reset
          </Link>
        )}
      </div>

      <div className="p-4 space-y-4">
        <div>
          <label htmlFor="cf-search" className="field-label">Search Part / Keyword</label>
          <input
            id="cf-search"
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Part number or keyword..."
            className="field-control h-9 text-xs"
          />
        </div>

        <div>
          <label htmlFor="cf-brand" className="field-label">Manufacturer / OEM</label>
          <select
            id="cf-brand"
            name="brand"
            defaultValue={brand}
            onChange={submit}
            className="field-control h-9 text-xs cursor-pointer"
          >
            <option value="">All Manufacturers ({brands.length})</option>
            {brands.slice(0, 120).map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.count.toLocaleString('en-US')})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-cat" className="field-label">Product Category</label>
          <select
            id="cf-cat"
            name="category"
            defaultValue={category}
            onChange={submit}
            className="field-control h-9 text-xs cursor-pointer"
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.count.toLocaleString('en-US')})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cf-cond" className="field-label">Condition</label>
          <select
            id="cf-cond"
            name="condition"
            defaultValue={condition}
            onChange={submit}
            className="field-control h-9 text-xs cursor-pointer"
          >
            <option value="">Any Condition</option>
            <option value="new">New (Original / Surplus)</option>
            <option value="overhauled">Overhauled / Serviceable</option>
            <option value="refurbished">Refurbished</option>
          </select>
        </div>

        <div>
          <label htmlFor="cf-sort" className="field-label">Sort By</label>
          <select
            id="cf-sort"
            name="sort"
            defaultValue={sort || 'relevance'}
            onChange={submit}
            className="field-control h-9 text-xs cursor-pointer"
          >
            <option value="relevance">Relevance / Quality</option>
            <option value="part-asc">Part Number (A–Z)</option>
            <option value="part-desc">Part Number (Z–A)</option>
            <option value="brand">Brand (A–Z)</option>
          </select>
        </div>

        <button type="submit" className="btn-dark w-full h-9 text-xs">
          Apply Filters
        </button>
      </div>
    </form>
  );
}
