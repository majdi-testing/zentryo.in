'use client';

import { useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

export function ProductPagination({ currentPage, totalPages, total, limit }: ProductPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const goToPage = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      if (page <= 1) {
        params.delete('page');
      } else {
        params.set('page', String(page));
      }
      const qs = params.toString();
      router.push(qs ? `/products?${qs}` : '/products', { scroll: false });
    },
    [router, searchParams]
  );

  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, total);

  const getVisiblePages = () => {
    const pages: (number | 'ellipsis')[] = [];
    const delta = 2;
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);
    if (left > 2) pages.push('ellipsis');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('ellipsis');
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  };

  return (
    <div className="border border-border bg-surface px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
        Showing <span className="text-primary font-semibold">{start}–{end}</span> of{' '}
        <span className="text-primary font-semibold">{total}</span> items
      </p>
      <div className="flex items-center gap-px bg-border border border-border">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
          className="h-9 w-9 bg-surface hover:bg-surface-alt disabled:opacity-40 flex items-center justify-center text-primary"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {getVisiblePages().map((page, index) =>
          page === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className="h-9 w-9 bg-surface flex items-center justify-center text-xs text-muted"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => goToPage(page)}
              className={cn(
                'h-9 w-9 font-mono text-xs font-semibold tabular-nums transition-colors',
                page === currentPage
                  ? 'bg-primary text-white pointer-events-none'
                  : 'bg-surface text-primary hover:bg-surface-alt'
              )}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          )
        )}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
          className="h-9 w-9 bg-surface hover:bg-surface-alt disabled:opacity-40 flex items-center justify-center text-primary"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
