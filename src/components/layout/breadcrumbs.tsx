import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'default' | 'hero';
  inverse?: boolean;
  className?: string;
}

export function Breadcrumbs({ items, inverse = false, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'font-mono text-[11px] uppercase tracking-[0.06em]',
        inverse ? 'crumbs-inverse' : 'crumbs-default',
        className
      )}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors">
            <Home className="h-3 w-3" />
            <span>Home</span>
          </Link>
        </li>
        {items
          .filter((item) => item.label.toLowerCase() !== 'home')
          .map((item, i) => (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 opacity-45" />
              {item.href ? (
                <Link href={item.href} className="transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold">{item.label}</span>
              )}
            </li>
          ))}
      </ol>
    </nav>
  );
}
