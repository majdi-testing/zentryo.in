import type { ReactNode } from 'react';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/layout/breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: BreadcrumbItem[];
  meta?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
  align?: 'left' | 'center';
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  meta,
  children,
  compact = false,
  align = 'left',
}: PageHeroProps) {
  return (
    <section className="bg-background border-b border-border py-6 lg:py-8">
      <div className="container-shell">
        <div className="border border-border bg-surface">
          {/* Top breadcrumb bar */}
          {crumbs && crumbs.length > 0 && (
            <div className="px-5 py-3 border-b border-border bg-surface-alt">
              <Breadcrumbs items={crumbs} className="mb-0" />
            </div>
          )}

          {/* Main hero box */}
          <div
            className={`grid lg:grid-cols-12 ${compact ? '' : 'min-h-[200px]'}`}
          >
            <div
              className={`${meta ? 'lg:col-span-8 lg:border-r border-border' : 'lg:col-span-12'} p-6 sm:p-8 lg:p-10 ${align === 'center' ? 'text-center' : ''}`}
            >
              <p className={`page-hero-eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
                {eyebrow}
              </p>
              <h1 className="page-hero-title">{title}</h1>
              {description && (
                <p className={`page-hero-desc ${align === 'center' ? 'mx-auto' : ''}`}>
                  {description}
                </p>
              )}
              {children && <div className="mt-7">{children}</div>}
            </div>

            {meta && (
              <div className="lg:col-span-4 border-t lg:border-t-0 border-border bg-surface-alt/60 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Scope / Reference
                </p>
                <div className="flex flex-wrap gap-2">{meta}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
