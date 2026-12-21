import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateSKU(category: string, brand: string, index: number): string {
  const cat = category.slice(0, 3).toUpperCase();
  const br = brand.slice(0, 3).toUpperCase();
  return `ZEN-${cat}-${br}-${String(index).padStart(5, '0')}`;
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function getAvailabilityColor(status: string): string {
  switch (status) {
    case 'in-stock':
      return 'text-[#166534] bg-[#f0fdf4] border border-[#bbf7d0]';
    case 'low-stock':
      return 'text-[#92400e] bg-[#fffbeb] border border-[#fde68a]';
    case 'out-of-stock':
      return 'text-[#991b1b] bg-[#fef2f2] border border-[#fecaca]';
    case 'made-to-order':
      return 'text-[#1e3a5f] bg-[#f0f4f8] border border-[#cbd5e1]';
    default:
      return 'text-[#55534c] bg-[#efede7] border border-[#d6d3c9]';
  }
}

export function getAvailabilityLabel(status: string): string {
  switch (status) {
    case 'in-stock': return 'In Stock';
    case 'low-stock': return 'Low Stock';
    case 'out-of-stock': return 'Out of Stock';
    case 'made-to-order': return 'Made to Order';
    default: return status;
  }
}

export const categoryImageMap: Record<string, string> = {
  'turbine-parts': '/images/catalog/turbine-parts.jpg',
  'compressor-parts': '/images/catalog/compressors-pumps.jpg',
  'valves-actuators': '/images/catalog/valves-actuators.jpg',
  'automation-controls': '/images/catalog/automation-lab.jpg',
  instrumentation: '/images/catalog/instrumentation.jpg',
  'electrical-motors': '/images/catalog/electrical-switchgear.jpg',
  'mechanical-transmission-bearings': '/images/catalog/industrial-gears.jpg',
  'seals-filters': '/images/catalog/seals-filters.jpg',
  'piping-fittings': '/images/catalog/piping-fittings.jpg',
};

export function getCategoryImage(categorySlug?: string | null): string {
  if (!categorySlug) return '/images/catalog/turbine-parts.jpg';
  const key = categorySlug.toLowerCase().trim();
  return categoryImageMap[key] || '/images/catalog/turbine-parts.jpg';
}

export const productImages = [
  '/images/catalog/turbine-parts.jpg',
  '/images/catalog/compressors-pumps.jpg',
  '/images/catalog/valves-actuators.jpg',
  '/images/catalog/instrumentation.jpg',
  '/images/catalog/seals-filters.jpg',
  '/images/catalog/piping-fittings.jpg',
  '/images/catalog/industrial-gears.jpg',
  '/images/catalog/automation-lab.jpg',
  '/images/catalog/electrical-switchgear.jpg',
];

export const heroImages = [
  '/images/catalog/gas-turbine-hero.jpg',
  '/images/catalog/supply-warehouse.jpg',
  '/images/catalog/automation-lab.jpg',
  '/images/catalog/engineering-workshop.jpg',
];

export function getImageIndex(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % productImages.length;
}

export function getHeroIndex(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % heroImages.length;
}

export function paginate<T>(items: T[], page: number, limit: number) {
  const total = items.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const end = start + limit;
  return {
    data: items.slice(start, end),
    total,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
