'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Package } from 'lucide-react';
import { cn, getAvailabilityColor, getAvailabilityLabel, getCategoryImage } from '@/lib/utils';

interface ProductCard {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  categorySlug?: string;
  sku?: string;
  shortDescription: string;
  availability: string;
  image: string;
}

export function FeaturedProducts() {
  const [products, setProducts] = useState<ProductCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products/featured')
      .then((res) => res.json())
      .then((data) => setProducts(data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-background border-b border-border py-14 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-border">
          <div>
            <p className="section-kicker mb-3">Catalogue Highlights · 05</p>
            <h2 className="section-title">Frequently quoted components.</h2>
            <p className="section-desc mt-3">
              Representative items from our active catalogue. Share any SKU or OEM code if you need a custom quote.
            </p>
          </div>
          <Link href="/products" className="btn-outline shrink-0 self-start md:self-auto">
            View Full Catalogue <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-surface p-5 animate-pulse">
                <div className="aspect-[4/3] bg-surface-alt mb-4" />
                <div className="h-3 bg-surface-alt w-1/3 mb-3" />
                <div className="h-4 bg-surface-alt w-3/4 mb-2" />
                <div className="h-3 bg-surface-alt w-full" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <Package className="h-9 w-9 text-muted mx-auto" />
            <h3>No featured products available</h3>
            <p>Browse our full catalogue or send us an RFQ directly.</p>
            <Link href="/products" className="btn-primary mt-5">
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {products.slice(0, 4).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-surface flex flex-col hover:bg-surface-alt/60 transition-colors"
              >
                <div className="aspect-[4/3] relative overflow-hidden border-b border-border bg-surface-alt">
                  <Image
                    src={product.image || getCategoryImage(product.categorySlug)}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-surface-dark text-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]">
                    {product.brand}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                      {product.category}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-[0.05em] px-1.5 py-0.5 rounded-[2px]',
                        getAvailabilityColor(product.availability)
                      )}
                    >
                      {getAvailabilityLabel(product.availability)}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-bold text-primary leading-snug tracking-[-0.015em] group-hover:text-accent transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed flex-1">
                    {product.shortDescription}
                  </p>
                </div>
                <div className="px-5 py-3 border-t border-border bg-surface-alt group-hover:bg-primary group-hover:text-white flex items-center justify-between transition-colors">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] opacity-80 truncate">
                    {product.sku || 'VIEW SPEC'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
