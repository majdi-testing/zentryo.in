import path from 'node:path';
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

export interface CatalogProduct {
  id: number;
  slug: string;
  partNumber: string;
  displayTitle: string;
  brand: string;
  brandSlug: string;
  category: string;
  categorySlug: string;
  type: string;
  typeSlug: string;
  description: string;
  keywords: string;
  nsn: string | null;
  cage: string | null;
  condition: string;
  availability: string;
  source: string;
  specifications: Record<string, string> | null;
  tier: string;
  qualityScore: number;
}

export interface CatalogCategory {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  count: number;
}

export interface CatalogType {
  categorySlug: string;
  slug: string;
  name: string;
  count: number;
}

export interface CatalogBrand {
  slug: string;
  name: string;
  group: string;
  count: number;
  categories: string[];
}

export interface CatalogSearchParams {
  search?: string;
  brand?: string; // name or slug
  category?: string; // name or slug
  type?: string; // slug
  condition?: string;
  sort?: 'relevance' | 'part-asc' | 'part-desc' | 'brand';
  page?: number;
  limit?: number;
}

export interface CatalogSearchResult {
  products: CatalogProduct[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const DB_PATH = path.join(process.cwd(), 'data', 'catalog.db');

let _db: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (_db) return _db;
  if (!fs.existsSync(DB_PATH)) {
    throw new Error(`Catalog database missing at ${DB_PATH}. Run: node scripts/build-catalog-db.mjs`);
  }
  _db = new DatabaseSync(DB_PATH, { readOnly: true });
  return _db;
}

function mapProduct(row: Record<string, unknown>): CatalogProduct {
  let specs: Record<string, string> | null = null;
  if (typeof row.specs_json === 'string' && row.specs_json) {
    try {
      specs = JSON.parse(row.specs_json);
    } catch {
      specs = null;
    }
  }
  return {
    id: Number(row.id),
    slug: String(row.slug),
    partNumber: String(row.part_number),
    displayTitle: String(row.display_title),
    brand: String(row.brand),
    brandSlug: String(row.brand_slug),
    category: String(row.category),
    categorySlug: String(row.category_slug),
    type: String(row.type),
    typeSlug: String(row.type_slug),
    description: String(row.description || ''),
    keywords: String(row.keywords || ''),
    nsn: row.nsn ? String(row.nsn) : null,
    cage: row.cage ? String(row.cage) : null,
    condition: String(row.condition || 'New / Refurbished on Request'),
    availability: String(row.availability || 'Quote on Request'),
    source: String(row.source),
    specifications: specs,
    tier: String(row.tier || 'B'),
    qualityScore: Number(row.quality_score || 50),
  };
}

function slugifyLookup(value: string): string {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildFtsQuery(raw: string): string {
  const tokens = raw
    .trim()
    .replace(/[^\w\s./-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 1)
    .slice(0, 6);
  if (!tokens.length) return '';
  return tokens.map((t) => `"${t.replace(/"/g, '')}"*`).join(' AND ');
}

export function getCatalogStats(): { productCount: number; categoryCount: number; brandCount: number } {
  const db = getDb();
  const productCount = Number((db.prepare('SELECT COUNT(*) AS c FROM products').get() as { c: number }).c);
  const categoryCount = Number((db.prepare('SELECT COUNT(*) AS c FROM categories').get() as { c: number }).c);
  const brandCount = Number((db.prepare('SELECT COUNT(*) AS c FROM brands').get() as { c: number }).c);
  return { productCount, categoryCount, brandCount };
}

export function getCategories(): CatalogCategory[] {
  const db = getDb();
  const rows = db.prepare('SELECT slug, name, short, description, icon, count FROM categories ORDER BY count DESC').all() as Record<string, unknown>[];
  return rows.map((r) => ({
    slug: String(r.slug),
    name: String(r.name),
    short: String(r.short),
    description: String(r.description || ''),
    icon: String(r.icon || 'Package'),
    count: Number(r.count || 0),
  }));
}

export function getCategoryBySlug(slugOrName: string): CatalogCategory | null {
  if (!slugOrName) return null;
  const clean = decodeURIComponent(slugOrName).trim().toLowerCase().replace(/\.html$/i, '');
  const slug = slugifyLookup(clean);
  const db = getDb();
  const row = db
    .prepare('SELECT slug, name, short, description, icon, count FROM categories WHERE slug = ? OR lower(name) = ? OR lower(short) = ? LIMIT 1')
    .get(slug, clean, clean) as Record<string, unknown> | undefined;
  if (!row) return null;
  return {
    slug: String(row.slug),
    name: String(row.name),
    short: String(row.short),
    description: String(row.description || ''),
    icon: String(row.icon || 'Package'),
    count: Number(row.count || 0),
  };
}

export function getCategoryTypes(categorySlug?: string, minCount = 1): CatalogType[] {
  const db = getDb();
  const rows = categorySlug
    ? (db.prepare('SELECT category_slug, type_slug, type_name, count FROM category_types WHERE category_slug = ? AND count >= ? ORDER BY count DESC, type_name ASC').all(categorySlug, minCount) as Record<string, unknown>[])
    : (db.prepare('SELECT category_slug, type_slug, type_name, count FROM category_types WHERE count >= ? ORDER BY count DESC, type_name ASC').all(minCount) as Record<string, unknown>[]);
  return rows.map((r) => ({
    categorySlug: String(r.category_slug),
    slug: String(r.type_slug),
    name: String(r.type_name),
    count: Number(r.count || 0),
  }));
}

export function getBrands(limit?: number): CatalogBrand[] {
  const db = getDb();
  const sql = limit
    ? 'SELECT slug, name, brand_group, count, categories_json FROM brands ORDER BY count DESC, name ASC LIMIT ?'
    : 'SELECT slug, name, brand_group, count, categories_json FROM brands ORDER BY count DESC, name ASC';
  const rows = (limit ? db.prepare(sql).all(limit) : db.prepare(sql).all()) as Record<string, unknown>[];
  return rows.map((r) => {
    let cats: string[] = [];
    try {
      cats = JSON.parse(String(r.categories_json || '[]'));
    } catch {
      cats = [];
    }
    return {
      slug: String(r.slug),
      name: String(r.name),
      group: String(r.brand_group || 'Industrial & OEM'),
      count: Number(r.count || 0),
      categories: cats,
    };
  });
}

export function getBrandBySlug(slugOrName: string): CatalogBrand | null {
  if (!slugOrName) return null;
  const clean = decodeURIComponent(slugOrName).trim().toLowerCase();
  const slug = slugifyLookup(clean);
  const db = getDb();
  const row = db
    .prepare('SELECT slug, name, brand_group, count, categories_json FROM brands WHERE slug = ? OR lower(name) = ? LIMIT 1')
    .get(slug, clean) as Record<string, unknown> | undefined;
  if (!row) return null;
  let cats: string[] = [];
  try {
    cats = JSON.parse(String(row.categories_json || '[]'));
  } catch {
    cats = [];
  }
  return {
    slug: String(row.slug),
    name: String(row.name),
    group: String(row.brand_group || 'Industrial & OEM'),
    count: Number(row.count || 0),
    categories: cats,
  };
}

export function getBrandGroups(): { name: string; brands: CatalogBrand[] }[] {
  const all = getBrands();
  const order = [
    'Turbines & Power Generation',
    'Rotating Equipment',
    'Automation & Controls',
    'Instrumentation & Monitoring',
    'Valves & Flow Control',
    'Industrial & OEM',
  ];
  const map = new Map<string, CatalogBrand[]>();
  for (const b of all) {
    const list = map.get(b.group) || [];
    list.push(b);
    map.set(b.group, list);
  }
  return order
    .filter((g) => (map.get(g) || []).length > 0)
    .map((g) => ({
      name: g,
      brands: (map.get(g) || []).slice(0, 10),
    }));
}

export function getBrandsForCategory(categorySlug: string, limit = 30): { slug: string; name: string; count: number }[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT brand_slug AS slug, brand AS name, COUNT(*) AS count FROM products WHERE category_slug = ? GROUP BY brand_slug, brand ORDER BY count DESC, name ASC LIMIT ?')
    .all(categorySlug, limit) as Record<string, unknown>[];
  return rows.map((r) => ({ slug: String(r.slug), name: String(r.name), count: Number(r.count) }));
}

export function getCategoriesForBrand(brandSlug: string): { slug: string; name: string; count: number }[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT category_slug AS slug, category AS name, COUNT(*) AS count FROM products WHERE brand_slug = ? GROUP BY category_slug, category ORDER BY count DESC, name ASC')
    .all(brandSlug) as Record<string, unknown>[];
  return rows.map((r) => ({ slug: String(r.slug), name: String(r.name), count: Number(r.count) }));
}

export function searchCatalog(params: CatalogSearchParams): CatalogSearchResult {
  const db = getDb();
  const limit = Math.max(1, Math.min(params.limit || 24, 100));
  const pageReq = Math.max(1, params.page || 1);

  const conditions: string[] = [];
  const bindings: (string | number)[] = [];

  if (params.category) {
    const cat = getCategoryBySlug(params.category);
    if (cat) {
      conditions.push('p.category_slug = ?');
      bindings.push(cat.slug);
    } else {
      conditions.push('p.category_slug = ?');
      bindings.push(slugifyLookup(params.category));
    }
  }

  if (params.type) {
    conditions.push('p.type_slug = ?');
    bindings.push(slugifyLookup(params.type));
  }

  if (params.brand) {
    const br = getBrandBySlug(params.brand);
    if (br) {
      conditions.push('p.brand_slug = ?');
      bindings.push(br.slug);
    } else {
      conditions.push('p.brand_slug = ?');
      bindings.push(slugifyLookup(params.brand));
    }
  }

  if (params.condition) {
    conditions.push('lower(p.condition) LIKE ?');
    bindings.push(`%${params.condition.toLowerCase()}%`);
  }

  const rawSearch = (params.search || '').trim();
  let useFts = false;
  let ftsQuery = '';
  if (rawSearch) {
    ftsQuery = buildFtsQuery(rawSearch);
    if (ftsQuery) {
      useFts = true;
      conditions.push('products_fts MATCH ?');
      bindings.push(ftsQuery);
    }
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const fromClause = useFts
    ? 'FROM products_fts JOIN products p ON p.id = products_fts.rowid'
    : 'FROM products p';

  let orderBy = 'ORDER BY p.quality_score DESC, p.id ASC';
  if (params.sort === 'part-asc') orderBy = 'ORDER BY p.part_number ASC';
  else if (params.sort === 'part-desc') orderBy = 'ORDER BY p.part_number DESC';
  else if (params.sort === 'brand') orderBy = 'ORDER BY p.brand ASC, p.part_number ASC';
  else if (useFts) orderBy = 'ORDER BY rank, p.quality_score DESC';

  try {
    const totalRow = db
      .prepare(`SELECT COUNT(*) AS c ${fromClause} ${whereClause}`)
      .get(...bindings) as { c: number };
    const total = Number(totalRow.c || 0);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(pageReq, totalPages);
    const offset = (page - 1) * limit;

    const rows = db
      .prepare(`SELECT p.* ${fromClause} ${whereClause} ${orderBy} LIMIT ? OFFSET ?`)
      .all(...bindings, limit, offset) as Record<string, unknown>[];

    return { products: rows.map(mapProduct), total, page, limit, totalPages };
  } catch {
    // Safe LIKE fallback if FTS query contains tricky punctuation
    const fallbackConditions = conditions.filter((c) => c !== 'products_fts MATCH ?');
    const fallbackBindings = useFts ? bindings.slice(0, -1) : [...bindings];
    if (rawSearch) {
      const like = `%${rawSearch}%`;
      fallbackConditions.push('(p.part_number LIKE ? OR p.display_title LIKE ? OR p.brand LIKE ?)');
      fallbackBindings.push(like, like, like);
    }
    const where = fallbackConditions.length ? `WHERE ${fallbackConditions.join(' AND ')}` : '';
    const totalRow = db
      .prepare(`SELECT COUNT(*) AS c FROM products p ${where}`)
      .get(...fallbackBindings) as { c: number };
    const total = Number(totalRow.c || 0);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(pageReq, totalPages);
    const offset = (page - 1) * limit;
    const rows = db
      .prepare(`SELECT p.* FROM products p ${where} ORDER BY p.quality_score DESC LIMIT ? OFFSET ?`)
      .all(...fallbackBindings, limit, offset) as Record<string, unknown>[];
    return { products: rows.map(mapProduct), total, page, limit, totalPages };
  }
}

export function getProductBySlug(slug: string): CatalogProduct | null {
  if (!slug) return null;
  const db = getDb();
  const clean = decodeURIComponent(slug).trim().toLowerCase().replace(/\.html$/i, '');
  const row = db
    .prepare('SELECT * FROM products WHERE slug = ? LIMIT 1')
    .get(clean) as Record<string, unknown> | undefined;
  return row ? mapProduct(row) : null;
}

export function getRelatedProducts(product: CatalogProduct, limit = 4): CatalogProduct[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM products
       WHERE slug != ? AND (
         (category_slug = ? AND type_slug = ?) OR
         brand_slug = ?
       )
       ORDER BY (category_slug = ? AND type_slug = ?) DESC, quality_score DESC
       LIMIT ?`
    )
    .all(
      product.slug,
      product.categorySlug,
      product.typeSlug,
      product.brandSlug,
      product.categorySlug,
      product.typeSlug,
      limit
    ) as Record<string, unknown>[];
  return rows.map(mapProduct);
}

export function getFeaturedProducts(limit = 8): CatalogProduct[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM products WHERE tier = 'A' ORDER BY quality_score DESC, id ASC LIMIT ?")
    .all(limit) as Record<string, unknown>[];
  return rows.map(mapProduct);
}

export function getPartIndex(perGroup = 24): { key: string; products: { slug: string; partNumber: string; brand: string; type: string }[] }[] {
  const db = getDb();
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const groups: { key: string; products: { slug: string; partNumber: string; brand: string; type: string }[] }[] = [];

  // Digits group
  const numRows = db
    .prepare("SELECT slug, part_number, brand, type FROM products WHERE part_number GLOB '[0-9]*' ORDER BY quality_score DESC, part_number ASC LIMIT ?")
    .all(perGroup) as Record<string, unknown>[];
  if (numRows.length > 0) {
    groups.push({
      key: '0-9',
      products: numRows.map((r) => ({
        slug: String(r.slug),
        partNumber: String(r.part_number),
        brand: String(r.brand),
        type: String(r.type),
      })),
    });
  }

  const stmt = db.prepare(
    'SELECT slug, part_number, brand, type FROM products WHERE part_number LIKE ? ORDER BY quality_score DESC, part_number ASC LIMIT ?'
  );
  for (const letter of letters) {
    const rows = stmt.all(`${letter}%`, perGroup) as Record<string, unknown>[];
    if (rows.length > 0) {
      groups.push({
        key: letter,
        products: rows.map((r) => ({
          slug: String(r.slug),
          partNumber: String(r.part_number),
          brand: String(r.brand),
          type: String(r.type),
        })),
      });
    }
  }
  return groups;
}

export function getProductSlugsChunk(
  limit: number,
  offset: number
): { slug: string; categorySlug: string; tier: string }[] {
  const db = getDb();
  const rows = db
    .prepare('SELECT slug, category_slug, tier FROM products ORDER BY id ASC LIMIT ? OFFSET ?')
    .all(limit, offset) as Record<string, unknown>[];
  return rows.map((r) => ({
    slug: String(r.slug),
    categorySlug: String(r.category_slug),
    tier: String(r.tier || 'B'),
  }));
}

export function typeaheadSearch(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return { query: '', products: [], brands: [], categories: [], total: 0 };
  }
  const { products, total } = searchCatalog({ search: query, limit: 18 });
  const ranked = [...products].sort((a, b) => {
    const score = (p: CatalogProduct) => {
      const part = p.partNumber.toLowerCase();
      const title = p.displayTitle.toLowerCase();
      if (part === needle) return 0;
      if (part.startsWith(needle)) return 1;
      if (title.startsWith(needle)) return 2;
      return 3;
    };
    return score(a) - score(b) || a.displayTitle.localeCompare(b.displayTitle);
  });

  const db = getDb();
  const brandRows = db
    .prepare('SELECT slug, name, count FROM brands WHERE lower(name) LIKE ? ORDER BY count DESC LIMIT 5')
    .all(`%${needle}%`) as Record<string, unknown>[];
  const catRows = db
    .prepare('SELECT slug, name, count FROM categories WHERE lower(name) LIKE ? OR lower(short) LIKE ? ORDER BY count DESC LIMIT 5')
    .all(`%${needle}%`, `%${needle}%`) as Record<string, unknown>[];

  return {
    query,
    total,
    products: ranked.slice(0, 7).map((p) => ({
      slug: p.slug,
      title: p.displayTitle,
      partNumber: p.partNumber,
      brand: p.brand,
      type: p.type,
    })),
    brands: brandRows.map((b) => ({ slug: String(b.slug), name: String(b.name), count: Number(b.count) })),
    categories: catRows.map((c) => ({ slug: String(c.slug), name: String(c.name), count: Number(c.count) })),
  };
}
