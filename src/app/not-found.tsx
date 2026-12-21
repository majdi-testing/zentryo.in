import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, Home, Package, Mail, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for does not exist. Browse our industrial products or contact us for assistance.',
};

export default function NotFound() {
  return (
    <section className="bg-drafting py-16 lg:py-24">
      <div className="container-shell">
        <div className="max-w-3xl mx-auto border border-border bg-border grid md:grid-cols-12 gap-px">
          {/* Left Big Error Code Box */}
          <div className="md:col-span-5 bg-surface-dark text-white p-10 flex flex-col justify-between gap-8">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
              HTTP · Missing Route
            </span>
            <h1 className="font-mono text-7xl sm:text-8xl font-bold tracking-tighter text-white leading-none tabular-nums">
              404
            </h1>
            <p className="font-mono text-[11px] text-[#9ba0a8] uppercase tracking-[0.08em]">
              Page not found
            </p>
          </div>

          {/* Right Action Box */}
          <div className="md:col-span-7 bg-surface p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-primary">
                This route does not exist.
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground leading-6">
                The page may have moved, been renamed, or been removed. Search our catalogue or jump to a core directory below.
              </p>

              <form action="/search" method="GET" className="mt-6 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-accent" />
                  <input
                    name="q"
                    placeholder="Search SKU or product..."
                    className="field-control pl-10"
                  />
                </div>
                <button type="submit" className="btn-dark px-4">
                  Find
                </button>
              </form>
            </div>

            <div className="grid sm:grid-cols-3 gap-2">
              <Link href="/" className="btn-primary justify-center text-xs">
                <Home className="h-3.5 w-3.5" /> Home
              </Link>
              <Link href="/products" className="btn-outline justify-center text-xs">
                <Package className="h-3.5 w-3.5" /> Products
              </Link>
              <Link href="/contact" className="btn-outline justify-center text-xs">
                <Mail className="h-3.5 w-3.5" /> Contact
              </Link>
            </div>

            <div className="pt-5 border-t border-border">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground mb-2.5">
                Quick Directory
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['Categories', 'Brands', 'Industries', 'Services', 'Solutions', 'Blog', 'FAQ', 'About'].map((page) => (
                  <Link
                    key={page}
                    href={`/${page.toLowerCase()}`}
                    className="chip hover:border-primary hover:text-primary transition-colors"
                  >
                    {page} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
