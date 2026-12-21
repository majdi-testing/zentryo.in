import {
  getBrandGroups,
  getBrands,
  getCatalogStats,
  getCategories,
  getCategoryTypes,
} from '@/lib/catalog/db';

export interface CatalogMenuLink {
  label: string;
  href: string;
  meta?: string;
}

export interface CatalogMenuSection {
  title: string;
  links: CatalogMenuLink[];
}

export interface CatalogMenuData {
  products: CatalogMenuSection[];
  brandGroups: CatalogMenuSection[];
  brandCount: number;
  productCount: number;
  categoryCount: number;
}

let _cachedMenu: CatalogMenuData | null = null;

export function buildCatalogMenu(): CatalogMenuData {
  if (_cachedMenu) return _cachedMenu;

  const stats = getCatalogStats();
  const categories = getCategories();
  const catNameBySlug = new Map(categories.map((c) => [c.slug, c.name]));

  const categoryLinks: CatalogMenuLink[] = categories.map((cat) => ({
    label: cat.name,
    href: `/products?category=${cat.slug}`,
    meta: `${cat.count.toLocaleString('en-US')} parts`,
  }));

  const popularTypes = getCategoryTypes(undefined, 10)
    .filter((t) => t.slug !== 'general')
    .slice(0, 9)
    .map((t) => ({
      label: t.name,
      href: `/products?category=${t.categorySlug}&type=${t.slug}`,
      meta: catNameBySlug.get(t.categorySlug) || t.categorySlug,
    }));

  const topBrands = getBrands(9).map((b) => ({
    label: b.name,
    href: `/brands/${b.slug}`,
    meta: `${b.count.toLocaleString('en-US')} parts`,
  }));

  const brandGroups: CatalogMenuSection[] = getBrandGroups()
    .slice(0, 3)
    .map((group) => ({
      title: group.name,
      links: group.brands.slice(0, 9).map((b) => ({
        label: b.name,
        href: `/brands/${b.slug}`,
        meta: `${b.count.toLocaleString('en-US')} parts`,
      })),
    }));

  _cachedMenu = {
    products: [
      { title: 'Browse by Category', links: categoryLinks },
      { title: 'Popular Part Types', links: popularTypes },
      { title: 'Leading Brands', links: topBrands },
    ],
    brandGroups,
    brandCount: stats.brandCount,
    productCount: stats.productCount,
    categoryCount: stats.categoryCount,
  };

  return _cachedMenu;
}
