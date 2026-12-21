'use client';

import Link from 'next/link';
import { ArrowUpRight, FileText, Globe } from 'lucide-react';
import { cn, getAvailabilityColor, getAvailabilityLabel, truncate, productImages } from '@/lib/utils';
import type { Product, ExternalProduct } from '@/types';

interface ProductCardProps {
  product: Product | ExternalProduct;
  viewMode?: 'grid' | 'list';
  isExternal?: boolean;
}

const sourceLabels: Record<string, string> = {
  google: 'Google Shopping',
  bing: 'Bing Shopping',
  fallback: 'Industrial Network',
};

export function ProductCard({ product, viewMode = 'grid', isExternal }: ProductCardProps) {
  const extProduct = product as ExternalProduct;
  const isExt = isExternal || ('isExternal' in product && product.isExternal === true);
  const imageIndex =
    product.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % productImages.length;
  const imageSrc =
    isExt && extProduct.imageUrl ? extProduct.imageUrl : productImages[imageIndex];

  const rfqHref = isExt
    ? `/rfq?productName=${encodeURIComponent(product.name)}&productSKU=${encodeURIComponent(product.sku)}&requirements=${encodeURIComponent(product.shortDescription || '')}`
    : '';

  const source = isExt ? extProduct.source : '';

  const body = (
    <article
      className={cn(
        'group bg-surface border border-border transition-colors hover:border-primary h-full flex overflow-hidden',
        viewMode === 'list' ? 'flex-col sm:flex-row' : 'flex-col'
      )}
    >
      {/* Media Box */}
      <div
        className={cn(
          'relative overflow-hidden bg-surface-alt shrink-0',
          viewMode === 'grid'
            ? 'aspect-[4/3] w-full border-b border-border'
            : 'aspect-[4/3] sm:aspect-auto sm:w-52 sm:border-r border-b sm:border-b-0 border-border'
        )}
      >
        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span
          className={cn(
            'absolute top-2.5 left-2.5 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]',
            isExt ? 'bg-accent text-white' : 'bg-surface-dark text-white'
          )}
        >
          {isExt ? 'Sourced' : product.brand}
        </span>
        {!isExt && product.tags.includes('featured') && (
          <span className="absolute top-2.5 right-2.5 bg-accent text-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.08em]">
            Featured
          </span>
        )}
      </div>

      {/* Content Box */}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="p-4 sm:p-5 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {product.category}
            </span>
            <span
              className={cn(
                'inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px]',
                isExt
                  ? 'text-[#92400e] bg-[#fffbeb] border border-[#fde68a]'
                  : getAvailabilityColor(product.availability)
              )}
            >
              {isExt ? 'Confirm Stock' : getAvailabilityLabel(product.availability)}
            </span>
          </div>

          <h3 className="text-[15px] font-bold text-primary leading-snug tracking-[-0.015em] group-hover:text-accent transition-colors line-clamp-2">
            {product.name}
          </h3>

          <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {truncate(product.shortDescription || '', viewMode === 'list' ? 170 : 100)}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <FileText className="h-3 w-3 text-accent" />
              {product.sku}
            </span>
            {isExt && source && (
              <span className="inline-flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {sourceLabels[source] || source}
              </span>
            )}
          </div>
        </div>

        {/* Footer Action Strip */}
        <div className="px-4 sm:px-5 py-3 border-t border-border bg-surface-alt flex items-center justify-between gap-3 group-hover:bg-primary group-hover:text-white transition-colors">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
            {isExt ? 'Request Quote & Details' : 'View Specification'}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </div>
      </div>
    </article>
  );

  if (isExt) {
    return (
      <Link href={rfqHref} className="block h-full">
        {body}
      </Link>
    );
  }

  return (
    <Link href={`/products/${product.slug}`} className="block h-full">
      {body}
    </Link>
  );
}
