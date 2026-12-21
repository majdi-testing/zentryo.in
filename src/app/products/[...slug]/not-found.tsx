import Link from 'next/link';
import type { Metadata } from 'next';
import { PackageSearch, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Product Not Found',
};

export default function ProductNotFound() {
  return (
    <section className="section-shell">
      <div className="container-shell">
        <div className="max-w-xl mx-auto border border-border bg-surface p-10 text-center">
          <div className="w-14 h-14 border border-border bg-background flex items-center justify-center mx-auto mb-5">
            <PackageSearch className="h-7 w-7 text-accent" />
          </div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Error · SKU Lookup
          </p>
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-primary mt-2">
            Product Not Found
          </h1>
          <p className="text-sm text-muted-foreground leading-7 mt-3">
            This product or category does not exist or may have moved. Browse our catalogue or submit an RFQ with your part number.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 justify-center">
            <Link href="/products" className="btn-primary">
              Browse Products <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/rfq" className="btn-outline">
              Submit RFQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
