'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Package, Search, ArrowUpRight } from 'lucide-react';

interface SuggestionProduct {
  slug: string;
  title: string;
  partNumber: string;
  brand: string;
  type: string;
}

interface SuggestionEntity {
  slug: string;
  name: string;
  count: number;
}

interface SearchData {
  query: string;
  products: SuggestionProduct[];
  brands: SuggestionEntity[];
  categories: SuggestionEntity[];
  total: number;
}

interface LiveSearchProps {
  variant?: 'header' | 'hero';
  placeholder?: string;
  defaultValue?: string;
  categories?: { slug: string; name: string; short: string }[];
  categoryDefault?: string;
  hiddenParams?: Record<string, string>;
  className?: string;
}

function highlight(text: string, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return text;
  const idx = text.toLowerCase().indexOf(needle);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-accent-soft text-accent font-bold px-0.5">{text.slice(idx, idx + needle.length)}</mark>
      {text.slice(idx + needle.length)}
    </>
  );
}

export function LiveSearch({
  variant = 'header',
  placeholder = 'Search part number, brand, or keyword...',
  defaultValue = '',
  categories = [],
  categoryDefault = '',
  hiddenParams,
  className = '',
}: LiveSearchProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const [query, setQuery] = useState(defaultValue);
  const [category, setCategory] = useState(categoryDefault);
  const [data, setData] = useState<SearchData | null>(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const trimmed = query.trim();

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  useEffect(() => {
    if (trimmed.length < 2) {
      setData(null);
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error('Search failed');
        const json = (await res.json()) as SearchData;
        setData(json);
        setOpen(true);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') setData(null);
      } finally {
        setLoading(false);
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [trimmed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    const params = new URLSearchParams();
    if (hiddenParams) {
      Object.entries(hiddenParams).forEach(([k, v]) => params.set(k, v));
    }
    if (trimmed) params.set('search', trimmed);
    if (category) params.set('category', category);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : '/products');
  };

  const hasResults =
    data && (data.products.length > 0 || data.brands.length > 0 || data.categories.length > 0);

  return (
    <div ref={rootRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} className={variant === 'hero' ? 'flex flex-col sm:flex-row gap-2' : 'flex'}>
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-accent pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.trim().length >= 2) setOpen(true);
            }}
            onFocus={() => {
              if (data && trimmed.length >= 2) setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false);
            }}
            placeholder={placeholder}
            aria-autocomplete="list"
            aria-controls={listId}
            className={
              variant === 'hero'
                ? 'w-full h-11 pl-9 pr-9 bg-surface border border-border-strong text-sm font-medium text-primary placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-accent/15'
                : 'w-full h-10 pl-9 pr-8 bg-background border border-border-strong text-xs font-medium text-primary placeholder:text-muted focus:outline-none focus:border-primary focus:bg-surface'
            }
          />
          {loading && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 animate-spin text-accent" />
          )}
        </div>

        {variant === 'hero' && categories.length > 0 && (
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter category"
            className="h-11 px-3 bg-surface border border-border-strong text-xs font-semibold text-primary focus:outline-none focus:border-primary sm:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        {variant === 'hero' && (
          <button type="submit" className="btn-primary h-11 px-6 shrink-0 whitespace-nowrap">
            Search Parts <ArrowUpRight className="h-4 w-4" />
          </button>
        )}
      </form>

      {open && trimmed.length >= 2 && (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-[1200] mt-1 bg-surface border border-primary shadow-[0_20px_50px_rgba(17,19,22,0.18)] max-h-[70vh] overflow-y-auto"
        >
          {loading && !data && (
            <div className="px-4 py-6 text-center font-mono text-xs text-muted-foreground">
              Searching 93,000+ indexed parts...
            </div>
          )}

          {!loading && data && !hasResults && (
            <div className="px-4 py-6 text-center">
              <p className="text-xs font-semibold text-primary">No exact match for “{trimmed}”</p>
              <Link
                href={`/rfq?productName=${encodeURIComponent(trimmed)}`}
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase text-accent hover:underline"
              >
                Request quote for this part <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {data && data.products.length > 0 && (
            <div className="border-b border-border">
              <p className="px-4 py-2 bg-surface-alt border-b border-border font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Matching Part Numbers
              </p>
              <div className="divide-y divide-border">
                {data.products.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 px-4 py-2.5 hover:bg-surface-alt transition-colors"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-border bg-background text-accent">
                      <Package className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-mono text-xs font-bold text-primary">
                        {highlight(product.partNumber, trimmed)}
                      </span>
                      <span className="block truncate text-[11px] text-muted-foreground mt-0.5">
                        {highlight(product.title, trimmed)}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] font-semibold uppercase text-muted-foreground pt-0.5">
                      {product.brand}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {data && data.brands.length > 0 && (
            <div className="border-b border-border">
              <p className="px-4 py-2 bg-surface-alt border-b border-border font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Brands
              </p>
              <div className="divide-y divide-border">
                {data.brands.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs hover:bg-surface-alt transition-colors"
                  >
                    <span className="font-bold text-primary">{highlight(b.name, trimmed)}</span>
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                      {b.count.toLocaleString('en-US')} parts
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {data && data.categories.length > 0 && (
            <div className="border-b border-border">
              <p className="px-4 py-2 bg-surface-alt border-b border-border font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Categories
              </p>
              <div className="divide-y divide-border">
                {data.categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/products?category=${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-xs hover:bg-surface-alt transition-colors"
                  >
                    <span className="font-bold text-primary">{highlight(c.name, trimmed)}</span>
                    <span className="font-mono text-[10px] text-muted-foreground tabular-nums">
                      {c.count.toLocaleString('en-US')} parts
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {data && data.total > 0 && (
            <Link
              href={`/products?search=${encodeURIComponent(trimmed)}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 bg-surface-dark text-white hover:bg-accent transition-colors font-mono text-[11px] font-semibold uppercase tracking-[0.06em]"
            >
              <span>View all results for “{trimmed}”</span>
              <span className="tabular-nums">{data.total.toLocaleString('en-US')} matches →</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default LiveSearch;
