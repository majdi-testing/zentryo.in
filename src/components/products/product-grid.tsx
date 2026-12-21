'use client';

import { PackageSearch } from 'lucide-react';
import { ProductCard } from '@/components/products/product-card';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  hideEmptyState?: boolean;
}

export function ProductGrid({ products, viewMode, hideEmptyState }: ProductGridProps) {
  if (products.length === 0) {
    if (hideEmptyState) return null;
    return (
      <div className="empty-state">
        <PackageSearch className="h-10 w-10 text-muted mx-auto" />
        <h3>No products found</h3>
        <p>Try adjusting your search keywords or clearing active filters.</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        viewMode === 'grid'
          ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
          : 'flex flex-col gap-3'
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </div>
  );
}
