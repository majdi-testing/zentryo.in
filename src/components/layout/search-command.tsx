'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Search, Loader2, ArrowUpRight, Globe, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface SearchResult {
  id: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  sku: string;
  isExternal?: boolean;
}

interface SearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SEARCH_CACHE = new Map<string, SearchResult[]>();

async function loadSearchProducts(): Promise<SearchResult[]> {
  const cached = SEARCH_CACHE.get('all');
  if (cached) return cached;
  const data = await fetch('/api/products/featured').then((r) => r.json()).catch(() => []);
  const results = (data || []).map((p: { id: string; slug: string; name: string; brand: string; category: string; sku: string }) => ({
    id: p.id,
    name: p.name,
    slug: `/products/${p.slug}`,
    category: p.category,
    brand: p.brand,
    sku: p.sku,
  }));
  SEARCH_CACHE.set('all', results);
  return results;
}

export function SearchCommand({ open, onOpenChange }: SearchCommandProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [externalResults, setExternalResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = results.length + externalResults.length;

  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setExternalResults([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    const lower = q.toLowerCase();
    const all = await loadSearchProducts();
    const filtered = all
      .filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.brand.toLowerCase().includes(lower) ||
          p.sku.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower)
      )
      .slice(0, 12);
    setResults(filtered);

    try {
      const res = await fetch(`/api/external-search?q=${encodeURIComponent(q)}&page=1`);
      const data = await res.json();
      if (data.data?.length) {
        setExternalResults(
          data.data
            .map((p: { id: string; name: string; brand: string; category: string; sku: string }) => ({
              id: `ext-${p.id}`,
              name: p.name,
              brand: p.brand,
              category: p.category,
              sku: p.sku,
              slug: `/rfq?productName=${encodeURIComponent(p.name)}&productSKU=${encodeURIComponent(p.sku)}`,
              isExternal: true,
            }))
            .slice(0, 6)
        );
      } else {
        setExternalResults([]);
      }
    } catch {
      setExternalResults([]);
    }
    setSearching(false);
    setSelected(0);
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => performSearch(value), 280);
  };

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => () => {
    if (debounce.current) clearTimeout(debounce.current);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((v) => Math.min(v + 1, Math.max(0, total - 1)));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((v) => Math.max(v - 1, 0));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl top-[10%] translate-y-0 p-0 gap-0 overflow-hidden border border-primary bg-surface">
        <DialogHeader className="sr-only">
          <DialogTitle>Search products</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-surface-alt">
          <Search className="h-4.5 w-4.5 text-accent shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by SKU, brand, part number, or category..."
            className="flex-1 text-sm font-medium text-primary placeholder:text-muted bg-transparent border-0 outline-none"
            aria-label="Search products"
          />
          {searching && <Loader2 className="h-4 w-4 animate-spin text-accent" />}
        </div>

        {query ? (
          <div className="max-h-[60vh] overflow-y-auto">
            {results.length > 0 && (
              <div>
                <p className="px-5 py-2.5 bg-background border-b border-border font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-muted-foreground">
                  Zentryo Catalogue
                </p>
                <ul className="divide-y divide-border">
                  {results.map((r, i) => (
                    <li key={r.id + i}>
                      <Link
                        href={r.slug}
                        onClick={() => onOpenChange(false)}
                        className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${selected === i ? 'bg-accent-soft' : 'hover:bg-surface-alt'}`}
                      >
                        <div className="w-8 h-8 border border-border bg-background flex items-center justify-center shrink-0">
                          <Search className="h-3.5 w-3.5 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-primary truncate">{r.name}</p>
                          <p className="font-mono text-[11px] text-muted-foreground mt-0.5 truncate">
                            {r.brand} · {r.category} · {r.sku}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-muted shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {externalResults.length > 0 && (
              <div>
                <p className="px-5 py-2.5 bg-background border-y border-border font-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-accent flex items-center gap-1.5">
                  <Globe className="h-3 w-3" /> Network Sourcing Results
                </p>
                <ul className="divide-y divide-border">
                  {externalResults.map((r, i) => {
                    const idx = results.length + i;
                    return (
                      <li key={r.id}>
                        <Link
                          href={r.slug}
                          onClick={() => onOpenChange(false)}
                          className={`flex items-center gap-3 px-5 py-3.5 transition-colors ${selected === idx ? 'bg-accent-soft' : 'hover:bg-surface-alt'}`}
                        >
                          <div className="w-8 h-8 border border-accent-border bg-accent-soft flex items-center justify-center shrink-0">
                            <FileText className="h-3.5 w-3.5 text-accent" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-primary truncate">{r.name}</p>
                            <p className="font-mono text-[11px] text-muted-foreground mt-0.5 truncate">
                              {r.brand} · {r.category} · RFQ
                            </p>
                          </div>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent shrink-0">
                            Quote
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {total === 0 && !searching && (
              <p className="px-5 py-10 text-center text-sm text-muted-foreground">
                No direct matches for “{query}”. Try viewing the full catalogue or submitting an RFQ.
              </p>
            )}

            <div className="px-5 py-3.5 bg-surface-alt border-t border-border flex items-center justify-between gap-4">
              <Link
                href={`/products?search=${encodeURIComponent(query)}`}
                onClick={() => onOpenChange(false)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary hover:text-accent transition-colors"
              >
                All results for “{query}” <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/rfq"
                onClick={() => onOpenChange(false)}
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent hover:underline"
              >
                Send RFQ →
              </Link>
            </div>
          </div>
        ) : (
          <div className="p-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-3">
              Quick Categories
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border border border-border">
              {['Bearings', 'Valves', 'Automation', 'Sensors', 'Turbine Parts', 'Hydraulics', 'Pneumatics', 'Electrical'].map((term) => (
                <Link
                  key={term}
                  href={`/products?search=${encodeURIComponent(term)}`}
                  onClick={() => onOpenChange(false)}
                  className="bg-surface px-3 py-2.5 text-xs font-semibold text-primary hover:bg-surface-alt hover:text-accent transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
