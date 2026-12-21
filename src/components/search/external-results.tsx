'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { Loader2, Globe, AlertTriangle, PackageSearch } from 'lucide-react';
import { ProductCard } from '@/components/products/product-card';
import type { ExternalProduct } from '@/types';

interface ExternalResultsProps {
  query: string;
}

export function ExternalResults({ query }: ExternalResultsProps) {
  const [products, setProducts] = useState<ExternalProduct[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(false);
  const [searchDone, setSearchDone] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const fetchIdRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const fetchExternal = useCallback(async (pageNum: number, fetchId: number) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/external-search?q=${encodeURIComponent(query)}&page=${pageNum}`);
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      if (fetchId !== fetchIdRef.current) return;
      if (data.data?.length) {
        setProducts((prev) => (pageNum === 1 ? data.data : [...prev, ...data.data]));
        setHasMore(pageNum < data.totalPages);
      } else {
        setHasMore(false);
      }
    } catch {
      if (fetchId === fetchIdRef.current) {
        setError(true);
        setHasMore(false);
      }
    } finally {
      if (fetchId === fetchIdRef.current) {
        setLoading(false);
        setInitialLoading(false);
        if (pageNum === 1) setSearchDone(true);
      }
    }
  }, [query]);

  useEffect(() => {
    if (!query.trim()) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    fetchIdRef.current += 1;
    const currentFetchId = fetchIdRef.current;
    setPage(1);
    setInitialLoading(true);
    setProducts([]);
    setHasMore(true);
    setError(false);
    setSearchDone(false);
    timerRef.current = setTimeout(() => {
      fetchExternal(1, currentFetchId);
    }, 0);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, fetchExternal]);

  useEffect(() => {
    if (!query.trim() || !hasMore || loading) return;
    const el = loaderRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          const nextPageNum = page + 1;
          setPage(nextPageNum);
          const currentFetchId = fetchIdRef.current;
          const t = setTimeout(() => {
            fetchExternal(nextPageNum, currentFetchId);
          }, 200);
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [query, page, hasMore, loading, fetchExternal]);

  if (!query.trim()) return null;
  if (initialLoading) {
    return (
      <div className="border border-border bg-surface p-10 flex items-center justify-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-accent" />
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
          Checking sourcing network...
        </span>
      </div>
    );
  }
  if (products.length === 0) {
    if (!searchDone) return null;
    return (
      <div className="empty-state">
        <PackageSearch className="h-10 w-10 text-muted mx-auto" />
        <h3>No matching sourced items</h3>
        <p>We couldn&apos;t find matches for “{query}”. Try another keyword or submit an RFQ.</p>
      </div>
    );
  }

  return (
    <div className="mt-10 pt-8 border-t border-border">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-2.5">
          <Globe className="h-4 w-4 text-accent" />
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            Network Sourced Results
          </h2>
        </div>
        <span className="chip chip-mono">RFQ Available</span>
      </div>
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4">
        {products.map((product, index) => (
          <ProductCard key={`${product.id}-${index}`} product={product} isExternal />
        ))}
      </div>
      <div ref={loaderRef} className="flex justify-center items-center py-6 gap-2">
        {loading && (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-accent" />
            <span className="font-mono text-xs text-muted-foreground">Loading more...</span>
          </>
        )}
        {!hasMore && products.length > 0 && (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            End of sourced results
          </span>
        )}
        {error && (
          <div className="flex items-center gap-2 text-accent text-xs font-medium">
            <AlertTriangle className="h-4 w-4" />
            <span>Could not load additional results</span>
          </div>
        )}
      </div>
    </div>
  );
}
