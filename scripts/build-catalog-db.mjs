import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const NEGBUY = 'C:/Users/md majdi/Desktop/negbuy';
const ZENTRYO = 'C:/Users/md majdi/Desktop/Zentryo';
const XLSX_REAL = 'C:/Users/md majdi/.gemini/antigravity/brain/4ba4ed0c-2cac-4fb2-b1de-d6851db5d45c/scratch/xlsx-real-parts.json';
const DB_DIR = path.join(ZENTRYO, 'data');
const DB_PATH = path.join(DB_DIR, 'catalog.db');

const TAXONOMY = [
  {
    slug: 'turbine-parts',
    name: 'Turbine Parts',
    short: 'Turbine Parts',
    description: 'Gas turbine blades, nozzles, shrouds, combustion parts, fuel nozzles, bearings, seals, and hot-section components for GE, Siemens, Pratt & Whitney, and industrial frames.',
    icon: 'Flame',
    types: [
      { slug: 'blades-buckets', name: 'Blades & Buckets', keywords: ['blade', 'bucket', 'airfoil'] },
      { slug: 'nozzles-vanes', name: 'Nozzles & Vanes', keywords: ['nozzle', 'vane', 'stator'] },
      { slug: 'shrouds-liners', name: 'Shrouds & Liners', keywords: ['shroud', 'liner', 'transition', 'combustor', 'combustion'] },
      { slug: 'fuel-system', name: 'Fuel System Parts', keywords: ['fuel', 'igniter', 'spark'] },
      { slug: 'rotors-casings', name: 'Rotors & Casings', keywords: ['rotor', 'casing', 'stator case', 'flange', 'disk', 'disc'] },
      { slug: 'seals-labyrinth', name: 'Turbine Seals', keywords: ['seal', 'honeycomb', 'labyrinth', 'gasket'] },
      { slug: 'hardware-fasteners', name: 'Turbine Hardware', keywords: ['bolt', 'nut', 'stud', 'pin', 'washer', 'clamp', 'bracket', 'plate', 'spacer', 'ring', 'shim', 'spring', 'key'] },
    ],
  },
  {
    slug: 'compressor-parts',
    name: 'Compressors & Pumps',
    short: 'Compressors & Pumps',
    description: 'Centrifugal and reciprocating compressor spares, dosing pumps, impellers, shafts, mechanical seals, and overhaul kits.',
    icon: 'Cog',
    types: [
      { slug: 'compressors', name: 'Compressors', keywords: ['compressor', 'impeller', 'diffuser'] },
      { slug: 'pumps', name: 'Pumps', keywords: ['pump', 'plunger', 'diaphragm'] },
      { slug: 'pump-spares', name: 'Pump Spares', keywords: ['housing', 'casing', 'sleeve', 'check ball', 'seat'] },
      { slug: 'kits', name: 'Overhaul Kits', keywords: ['kit', 'repair', 'overhaul', 'service'] },
    ],
  },
  {
    slug: 'valves-actuators',
    name: 'Valves & Actuators',
    short: 'Valves & Actuators',
    description: 'Gate, globe, ball, butterfly, check, control, solenoid, and safety relief valves with pneumatic, hydraulic, and electric actuators.',
    icon: 'Sliders',
    types: [
      { slug: 'control-valves', name: 'Control Valves', keywords: ['control valve', 'proportional', 'servo'] },
      { slug: 'ball-gate-valves', name: 'Ball, Gate & Globe Valves', keywords: ['ball valve', 'gate valve', 'globe valve', 'butterfly', 'needle valve'] },
      { slug: 'solenoid-valves', name: 'Solenoid Valves', keywords: ['solenoid', 'directional', 'manifold'] },
      { slug: 'check-relief-valves', name: 'Check & Relief Valves', keywords: ['check valve', 'relief', 'safety', 'non-return', 'regulator'] },
      { slug: 'actuators', name: 'Actuators & Positioners', keywords: ['actuator', 'positioner', 'cylinder', 'pneumatic'] },
    ],
  },
  {
    slug: 'automation-controls',
    name: 'Automation & Controls',
    short: 'Automation & Controls',
    description: 'PLC racks, I/O cards, turbine controllers, HMI panels, governor modules, protection relays, and industrial networking hardware.',
    icon: 'Cpu',
    types: [
      { slug: 'plc-io-modules', name: 'PLC & I/O Modules', keywords: ['plc', 'i/o', 'module', 'card', 'rack', 'cpu', 'analog', 'digital', '1756', '1769', 'ic693', 'is220', 'is200'] },
      { slug: 'controllers-governors', name: 'Controllers & Governors', keywords: ['controller', 'governor', 'mark', 'woodward', 'relay', 'protection', 'multilin', 'unit'] },
      { slug: 'hmi-terminals', name: 'HMI & Displays', keywords: ['hmi', 'panelview', 'terminal', 'display', 'screen', 'operator'] },
      { slug: 'networking', name: 'Industrial Networking', keywords: ['switch', 'ethernet', 'ionet', 'gateway', 'comm'] },
      { slug: 'automation-accessories', name: 'Control Accessories', keywords: ['base', 'cable', 'adapter', 'connector', 'interface', 'power'] },
    ],
  },
  {
    slug: 'instrumentation',
    name: 'Instrumentation',
    short: 'Instrumentation',
    description: 'Vibration probes, proximity sensors, pressure/temperature transmitters, gauges, flowmeters, flame scanners, and gas detectors.',
    icon: 'Gauge',
    types: [
      { slug: 'sensors-probes', name: 'Sensors & Probes', keywords: ['sensor', 'probe', 'proximitor', 'accelerometer', 'transducer', 'rtd', 'thermocouple'] },
      { slug: 'transmitters', name: 'Transmitters', keywords: ['transmitter', '3051', 'pressure', 'temp'] },
      { slug: 'gauges-switches', name: 'Gauges & Switches', keywords: ['gauge', 'switch', 'microswitch', 'indicator'] },
      { slug: 'flow-measurement', name: 'Flow Measurement', keywords: ['flowmeter', 'flow', 'panaflow', 'meter'] },
      { slug: 'analysers-detectors', name: 'Analysers & Detectors', keywords: ['analyser', 'analyzer', 'detector', 'gas', 'moisture', 'hygrometer', 'sensepoint'] },
      { slug: 'flame-monitoring', name: 'Flame & Vibration Monitoring', keywords: ['flame', 'monitor', 'vibration', '3300', '3500', 'bently'] },
    ],
  },
  {
    slug: 'electrical-motors',
    name: 'Electrical & Motors',
    short: 'Electrical & Motors',
    description: 'Industrial motors, VFDs and drives, circuit breakers, contactors, transformers, UPS systems, batteries, and power supplies.',
    icon: 'Zap',
    types: [
      { slug: 'motors', name: 'Motors', keywords: ['motor', 'stator', 'armature'] },
      { slug: 'drives', name: 'Drives & VFDs', keywords: ['drive', 'vfd', 'inverter', 'acs800', 'acs880'] },
      { slug: 'circuit-breakers', name: 'Circuit Breakers & Switchgear', keywords: ['breaker', 'mccb', 'switchgear', 'ats', 'disconnect', 'fuse'] },
      { slug: 'contactors-starters', name: 'Contactors & Starters', keywords: ['contactor', 'starter', 'contact', 'coil'] },
      { slug: 'transformers', name: 'Transformers', keywords: ['transformer', 'ct', 'rectifier'] },
      { slug: 'power-supplies', name: 'Power Supplies & UPS', keywords: ['power supply', 'ups', 'battery', 'charger', 'converter', 'dc '] },
      { slug: 'electrical-components', name: 'Electrical Components', keywords: ['capacitor', 'resistor', 'fan', 'lamp', 'push button', 'electronic', 'pcb', 'board', 'wire', 'harness', 'plug'] },
    ],
  },
  {
    slug: 'mechanical-transmission-bearings',
    name: 'Mechanical Power Transmission',
    short: 'Power Transmission',
    description: 'Industrial ball and roller bearings, gearboxes, reducers, flexible couplings, shafts, and heavy driveline components.',
    icon: 'RotateCw',
    types: [
      { slug: 'bearings', name: 'Bearings', keywords: ['bearing', 'bushing', 'ball', 'roller', 'thrust', 'journal'] },
      { slug: 'gearboxes', name: 'Gearboxes & Gear Units', keywords: ['gearbox', 'gear', 'reducer', 'pinion', 'sprocket', 'helical'] },
      { slug: 'couplings', name: 'Couplings', keywords: ['coupling', 'sleeve', 'flange', 'element'] },
      { slug: 'shafts', name: 'Shafts & Hardware', keywords: ['shaft', 'axle', 'spline', 'hub', 'locknut', 'stud', 'bolt', 'fastener'] },
    ],
  },
  {
    slug: 'seals-filters',
    name: 'Seals, Filters & Consumables',
    short: 'Seals & Filters',
    description: 'Air inlet filters, hydraulic and lube oil filter elements, mechanical seals, O-rings, spiral gaskets, and maintenance service kits.',
    icon: 'ShieldCheck',
    types: [
      { slug: 'filters-elements', name: 'Filters & Elements', keywords: ['filter', 'element', 'cartridge', 'strainer', 'coalescer', 'breather'] },
      { slug: 'seals-gaskets', name: 'Seals & Gaskets', keywords: ['seal', 'gasket', 'o-ring', 'oring', 'packing', 'diaphragm', 'lip seal'] },
      { slug: 'service-kits', name: 'Service Kits', keywords: ['kit', 'service pack', 'overhaul', 'set'] },
      { slug: 'fluids', name: 'Fluids & Lubricants', keywords: ['oil', 'grease', 'lubricant', 'fluid'] },
    ],
  },
  {
    slug: 'piping-fittings',
    name: 'Piping & Fittings',
    short: 'Piping & Fittings',
    description: 'Instrumentation tube fittings, adapters, unions, tees, elbows, bulkhead connectors, tubing, and hydraulic manifolds.',
    icon: 'Pipette',
    types: [
      { slug: 'fittings', name: 'Fittings & Adapters', keywords: ['union', 'adapter', 'connector', 'nipple', 'bushing', 'cap', 'plug', 'bulkhead', 'ferrule', 'coupling'] },
      { slug: 'tees-elbows', name: 'Tees & Elbows', keywords: ['tee', 'elbow', 'cross', 'flange'] },
      { slug: 'tubing-manifolds', name: 'Tubing & Manifolds', keywords: ['tube', 'tubing', 'pipe', 'hose', 'manifold'] },
    ],
  },
];

const TAX_MAP = new Map(TAXONOMY.map((c) => [c.slug, c]));

const CATEGORY_ALIASES = new Map([
  ['turbine parts', 'turbine-parts'],
  ['gas turbine parts', 'turbine-parts'],
  ['gas turbine', 'turbine-parts'],
  ['hot stock / quick-ship items', 'turbine-parts'],
  ['hot-stock', 'turbine-parts'],
  ['compressors & pumps', 'compressor-parts'],
  ['compressor parts', 'compressor-parts'],
  ['pumps', 'compressor-parts'],
  ['hydraulics', 'compressor-parts'],
  ['valves & actuators', 'valves-actuators'],
  ['valves', 'valves-actuators'],
  ['pneumatics', 'valves-actuators'],
  ['manifolds', 'piping-fittings'],
  ['automation & controls', 'automation-controls'],
  ['automation', 'automation-controls'],
  ['controllers', 'automation-controls'],
  ['plc accessories', 'automation-controls'],
  ['plc-accessories', 'automation-controls'],
  ['instrumentation', 'instrumentation'],
  ['sensors', 'instrumentation'],
  ['electrical & motors', 'electrical-motors'],
  ['electrical', 'electrical-motors'],
  ['mechanical power transmission', 'mechanical-transmission-bearings'],
  ['bearings', 'mechanical-transmission-bearings'],
  ['gears', 'mechanical-transmission-bearings'],
  ['couplings', 'mechanical-transmission-bearings'],
  ['fasteners', 'mechanical-transmission-bearings'],
  ['seals, filters & consumables', 'seals-filters'],
  ['seals', 'seals-filters'],
  ['filters', 'seals-filters'],
  ['piping & fittings', 'piping-fittings'],
]);

const BRAND_GROUPS = {
  ge: 'Turbines & Power Generation',
  siemens: 'Turbines & Power Generation',
  'pratt-whitney': 'Turbines & Power Generation',
  'rolls-royce': 'Turbines & Power Generation',
  alstom: 'Turbines & Power Generation',
  'mitsubishi': 'Turbines & Power Generation',
  solar: 'Turbines & Power Generation',
  'nuovo-pignone': 'Turbines & Power Generation',
  'bhge': 'Turbines & Power Generation',
  flender: 'Rotating Equipment',
  'milton-roy': 'Rotating Equipment',
  'atlas-copco': 'Rotating Equipment',
  skf: 'Rotating Equipment',
  nsk: 'Rotating Equipment',
  fag: 'Rotating Equipment',
  timken: 'Rotating Equipment',
  'ingersoll-rand': 'Rotating Equipment',
  sulzer: 'Rotating Equipment',
  goulds: 'Rotating Equipment',
  aaf: 'Rotating Equipment',
  'zenith-pumps': 'Rotating Equipment',
  abb: 'Automation & Controls',
  woodward: 'Automation & Controls',
  'allen-bradley': 'Automation & Controls',
  schneider: 'Automation & Controls',
  'schneider-electric': 'Automation & Controls',
  'ge-fanuc': 'Automation & Controls',
  fanuc: 'Automation & Controls',
  gutor: 'Automation & Controls',
  baldor: 'Automation & Controls',
  vicor: 'Automation & Controls',
  rockwell: 'Automation & Controls',
  honeywell: 'Instrumentation & Monitoring',
  'bently-nevada': 'Instrumentation & Monitoring',
  qualitrol: 'Instrumentation & Monitoring',
  rosemount: 'Instrumentation & Monitoring',
  panametrics: 'Instrumentation & Monitoring',
  'ai-tek': 'Instrumentation & Monitoring',
  airpax: 'Instrumentation & Monitoring',
  dynalco: 'Instrumentation & Monitoring',
  emerson: 'Instrumentation & Monitoring',
  yokogawa: 'Instrumentation & Monitoring',
  'endress-hauser': 'Instrumentation & Monitoring',
  swagelok: 'Valves & Flow Control',
  'leslie-controls': 'Valves & Flow Control',
  jamesbury: 'Valves & Flow Control',
  parker: 'Valves & Flow Control',
  festo: 'Valves & Flow Control',
  smc: 'Valves & Flow Control',
  'bosch-rexroth': 'Valves & Flow Control',
  danfoss: 'Valves & Flow Control',
  fisher: 'Valves & Flow Control',
  cameron: 'Valves & Flow Control',
};

function slugify(val) {
  return String(val || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normKey(s) {
  return String(s || '').trim().toUpperCase().replace(/[^A-Z0-9]+/g, '');
}

function resolveCategory(rawCat, textHint) {
  const clean = String(rawCat || '').trim().toLowerCase();
  if (CATEGORY_ALIASES.has(clean)) return TAX_MAP.get(CATEGORY_ALIASES.get(clean));
  for (const [alias, slug] of CATEGORY_ALIASES.entries()) {
    if (clean.includes(alias)) return TAX_MAP.get(slug);
  }
  const h = String(textHint || '').toLowerCase();
  if (/valve|actuator|solenoid|regulator/.test(h)) return TAX_MAP.get('valves-actuators');
  if (/bearing|gear|coupling|shaft/.test(h)) return TAX_MAP.get('mechanical-transmission-bearings');
  if (/filter|seal|gasket|o-ring|element/.test(h)) return TAX_MAP.get('seals-filters');
  if (/sensor|probe|transmitter|gauge|flowmeter|flame|vibration/.test(h)) return TAX_MAP.get('instrumentation');
  if (/plc|module|controller|governor|hmi|relay|card/.test(h)) return TAX_MAP.get('automation-controls');
  if (/motor|drive|breaker|transformer|battery|ups|power supply/.test(h)) return TAX_MAP.get('electrical-motors');
  if (/pump|compressor|impeller/.test(h)) return TAX_MAP.get('compressor-parts');
  if (/fitting|tee|elbow|union|tube|manifold|pipe|adapter/.test(h)) return TAX_MAP.get('piping-fittings');
  return TAX_MAP.get('turbine-parts');
}

function resolveType(cat, hay) {
  const lower = String(hay || '').toLowerCase();
  for (const t of cat.types) {
    if (t.keywords.some((kw) => lower.includes(kw))) {
      return { slug: t.slug, name: t.name };
    }
  }
  return { slug: 'general', name: 'General Parts' };
}

function cleanBrand(raw) {
  let b = String(raw || '').trim();
  if (!b || b.toLowerCase() === 'unknown' || b.toLowerCase() === 'various') return 'OEM';
  if (b.toUpperCase() === 'GENERAL ELECTRIC' || b.toUpperCase() === 'GE POWER' || b.toUpperCase() === 'GE ENERGY') return 'GE';
  if (b.toUpperCase() === 'SIEMENS ENERGY') return 'Siemens';
  return b;
}

function cleanDesc(val) {
  if (!val) return '';
  return String(val)
    .replace(/\s+/g, ' ')
    .replace(/from AGO Aviation/gi, 'from ZENTRYO')
    .replace(/AGO Aviation/gi, 'ZENTRYO')
    .replace(/turbospare/gi, 'ZENTRYO')
    .replace(/turbinespare/gi, 'ZENTRYO')
    .replace(/turboiron/gi, 'ZENTRYO')
    .trim();
}

function parseCSVLine(line) {
  const res = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQ = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQ = true;
    } else if (ch === ',') {
      res.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  res.push(cur);
  return res;
}

console.log('Preparing SQLite catalog database...');
fs.mkdirSync(DB_DIR, { recursive: true });
for (const ext of ['', '-wal', '-shm']) {
  const p = DB_PATH + ext;
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA synchronous = OFF;
  PRAGMA temp_store = MEMORY;
  PRAGMA cache_size = -64000;

  CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    part_number TEXT NOT NULL,
    display_title TEXT NOT NULL,
    brand TEXT NOT NULL,
    brand_slug TEXT NOT NULL,
    category TEXT NOT NULL,
    category_slug TEXT NOT NULL,
    type TEXT NOT NULL,
    type_slug TEXT NOT NULL,
    description TEXT,
    keywords TEXT,
    nsn TEXT,
    cage TEXT,
    condition TEXT,
    availability TEXT DEFAULT 'Quote on Request',
    source TEXT NOT NULL,
    specs_json TEXT,
    tier TEXT DEFAULT 'B',
    quality_score INTEGER DEFAULT 50
  );

  CREATE TABLE categories (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    short TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    count INTEGER DEFAULT 0
  );

  CREATE TABLE brands (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    brand_group TEXT,
    count INTEGER DEFAULT 0,
    categories_json TEXT
  );

  CREATE TABLE category_types (
    category_slug TEXT NOT NULL,
    type_slug TEXT NOT NULL,
    type_name TEXT NOT NULL,
    count INTEGER DEFAULT 0,
    PRIMARY KEY (category_slug, type_slug)
  );
`);

const insertStmt = db.prepare(`
  INSERT INTO products (
    slug, part_number, display_title, brand, brand_slug,
    category, category_slug, type, type_slug, description,
    keywords, nsn, cage, condition, availability, source,
    specs_json, tier, quality_score
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const seenKeys = new Set();
const seenSlugs = new Set();
const brandCounts = new Map();
const brandCats = new Map();
const catCounts = new Map();
const typeCounts = new Map();
let totalInserted = 0;

function addRecord(rec) {
  const partNumber = String(rec.partNumber || '').trim().replace(/\s+/g, ' ').toUpperCase();
  if (!partNumber || partNumber.length < 2) return false;
  const brand = cleanBrand(rec.brand);
  const brandSlug = slugify(brand) || 'oem';
  const dedupKey = `${normKey(brand)}::${normKey(partNumber)}`;
  if (seenKeys.has(dedupKey)) return false;
  seenKeys.add(dedupKey);

  let baseSlug = slugify(`${brandSlug}-${partNumber}`);
  if (!baseSlug) return false;
  let slug = baseSlug;
  let bump = 2;
  while (seenSlugs.has(slug)) {
    slug = `${baseSlug}-${bump++}`;
  }
  seenSlugs.add(slug);

  const rawTitle = cleanDesc(rec.title || rec.name || `${brand} ${partNumber}`);
  const cat = resolveCategory(rec.category, `${rawTitle} ${rec.keywords || ''}`);
  const type = resolveType(cat, `${rawTitle} ${partNumber} ${rec.keywords || ''}`);

  const description = cleanDesc(rec.description) || '';
  const keywords = cleanDesc(rec.keywords) || `${partNumber} ${brand} ${cat.name} ${type.name}`;
  const nsn = rec.nsn ? String(rec.nsn).trim() : null;
  const cage = rec.cage ? String(rec.cage).trim() : null;
  const condition = rec.condition ? String(rec.condition).trim() : 'New / Refurbished on Request';
  const availability = rec.availability ? String(rec.availability).trim() : 'Quote on Request';
  const specsJson = rec.specs ? JSON.stringify(rec.specs) : null;

  let score = 40;
  if (/\d/.test(partNumber)) score += 20;
  if (rawTitle.length >= 10) score += 10;
  if (description.length >= 20) score += 15;
  if (nsn) score += 10;
  if (specsJson) score += 5;
  const tier = score >= 85 ? 'A' : score >= 60 ? 'B' : 'C';

  insertStmt.run(
    slug, partNumber, rawTitle.slice(0, 260), brand, brandSlug,
    cat.name, cat.slug, type.name, type.slug, description.slice(0, 1200),
    keywords.slice(0, 500), nsn, cage, condition, availability, rec.source,
    specsJson, tier, Math.min(100, score)
  );

  catCounts.set(cat.slug, (catCounts.get(cat.slug) || 0) + 1);
  const tKey = `${cat.slug}|${type.slug}`;
  const tExisting = typeCounts.get(tKey) || { cat: cat.slug, slug: type.slug, name: type.name, count: 0 };
  tExisting.count++;
  typeCounts.set(tKey, tExisting);

  const bExisting = brandCounts.get(brandSlug) || { slug: brandSlug, name: brand, count: 0 };
  bExisting.count++;
  brandCounts.set(brandSlug, bExisting);
  if (!brandCats.has(brandSlug)) brandCats.set(brandSlug, new Set());
  brandCats.get(brandSlug).add(cat.name);

  totalInserted++;
  return true;
}

db.exec('BEGIN');

// 1. ago-next curated products.json
{
  const arr = JSON.parse(fs.readFileSync(`${NEGBUY}/ago-next/src/data/static/products/products.json`, 'utf8'));
  let n = 0;
  for (const p of arr) {
    if (addRecord({
      partNumber: p.part,
      title: p.title || p.name,
      brand: p.brand,
      category: p.category,
      description: p.description,
      keywords: p.keywords,
      specs: p.specifications,
      source: 'ago-next',
    })) n++;
  }
  console.log(`1. ago-next products.json: +${n}`);
}

// 2. ago-next legacy-catalog.json (52k real parts)
{
  const arr = JSON.parse(fs.readFileSync(`${NEGBUY}/ago-next/src/data/static/products/legacy-catalog.json`, 'utf8'));
  let n = 0;
  for (const p of arr) {
    if (addRecord({
      partNumber: p.part,
      title: p.title || p.name,
      brand: p.brand,
      category: p.category,
      description: p.description,
      keywords: p.keywords,
      specs: p.specifications,
      source: 'ago-legacy',
    })) n++;
  }
  console.log(`2. ago-next legacy-catalog.json: +${n}`);
}

// 3. turbospare (55.9k incl. turbinespare + turboiron hot-stock!)
{
  const arr = JSON.parse(fs.readFileSync(`${NEGBUY}/turbospare/data/products.json`, 'utf8'));
  let n = 0;
  for (const p of arr) {
    if (addRecord({
      partNumber: p.partNumber || p.part || p.sku,
      title: p.title || p.shortDescription || p.name || p.partNumber,
      brand: p.manufacturer || p.brand || 'OEM',
      category: p.category || p.categoryName,
      description: p.description || p.shortDescription,
      keywords: Array.isArray(p.keywords) ? p.keywords.join(' ') : p.keywords,
      nsn: p.nsn,
      cage: p.cage,
      condition: p.condition,
      availability: p.stockStatus || p.availability,
      specs: p.specifications || p.technicalSpecifications,
      source: 'turbospare',
    })) n++;
  }
  console.log(`3. turbospare/turbinespare/turboiron merged: +${n}`);
}

// 4. aeroturbinespare CSVs
{
  // 2024-LM Spare Parts Catalog.csv
  const lmRaw = fs.readFileSync(`${NEGBUY}/aeroturbinespare.com-data/New folder/2024-LM Spare Parts Catalog.csv`, 'utf8');
  const lmLines = lmRaw.split(/\r?\n/);
  let n = 0;
  for (let i = 1; i < lmLines.length; i++) {
    if (!lmLines[i].trim()) continue;
    const cols = parseCSVLine(lmLines[i]);
    const pn = cols[0]?.trim();
    const kw = cols[1]?.trim() || '';
    if (!pn) continue;
    if (addRecord({
      partNumber: pn,
      title: kw ? `${pn} ${kw}` : `GE LM ${pn}`,
      brand: 'GE',
      category: 'Turbine Parts',
      description: `GE LM aero-derivative gas turbine component (${kw || 'Spare Part'}). Lead time ref: ${cols[2] || 'Quote'}.`,
      keywords: `GE LM2500 LM6000 aero-derivative ${pn} ${kw}`,
      source: 'aeroturbinespare-lm',
    })) n++;
  }
  console.log(`4a. aeroturbinespare LM CSV: +${n}`);

  // Frame 6B CSV
  const f6Raw = fs.readFileSync(`${NEGBUY}/aeroturbinespare.com-data/New folder/Frame6B_Spare_Parts_In_Stock_2019.csv`, 'utf8');
  const f6Lines = f6Raw.split(/\r?\n/);
  let n2 = 0;
  for (let i = 1; i < f6Lines.length; i++) {
    if (!f6Lines[i].trim()) continue;
    const cols = parseCSVLine(f6Lines[i]);
    const mfr = cols[0]?.trim() || 'GE';
    const name = cols[1]?.trim() || '';
    const pn = cols[2]?.trim() || '';
    const qty = cols[3]?.trim() || '';
    if (!pn) continue;
    if (addRecord({
      partNumber: pn,
      title: name ? `${pn} ${name}` : `${mfr} ${pn}`,
      brand: mfr,
      category: 'Turbine Parts',
      description: `GE Frame 6B gas turbine spare part: ${name}.`,
      keywords: `GE Frame 6B MS6001B ${mfr} ${pn} ${name}`,
      availability: qty && Number(qty) > 0 ? 'In Stock / Confirm' : 'Quote on Request',
      source: 'aeroturbinespare-6b',
    })) n2++;
  }
  console.log(`4b. aeroturbinespare Frame 6B CSV: +${n2}`);

  // aeroturbinespare_parts_2026-06-23.csv
  const atsRaw = fs.readFileSync(`${NEGBUY}/aeroturbinespare.com-data/aeroturbinespare_parts_2026-06-23.csv`, 'utf8');
  const atsLines = atsRaw.split(/\r?\n/);
  let n3 = 0;
  for (let i = 1; i < atsLines.length; i++) {
    if (!atsLines[i].trim()) continue;
    const c = parseCSVLine(atsLines[i]);
    if (!c[3]) continue;
    if (addRecord({
      partNumber: c[3],
      title: c[5] || c[4] || c[3],
      brand: c[9] || 'OEM',
      category: c[8] || 'Turbine Parts',
      description: c[4] || c[5],
      nsn: c[1],
      cage: c[2],
      condition: c[10],
      availability: c[11],
      source: 'aeroturbinespare',
    })) n3++;
  }
  console.log(`4c. aeroturbinespare 2026 CSV: +${n3}`);
}

// 5. aeroturbinespare real XLSX parts
if (fs.existsSync(XLSX_REAL)) {
  const arr = JSON.parse(fs.readFileSync(XLSX_REAL, 'utf8'));
  let n = 0;
  for (const p of arr) {
    if (addRecord({
      partNumber: p.part,
      title: `${p.part} ${p.title}`,
      brand: p.brand,
      category: p.category,
      keywords: p.keywords,
      source: p.source,
    })) n++;
  }
  console.log(`5. aeroturbinespare XLSX (V94.2 + 9HA): +${n}`);
}

// 6. Existing Zentryo 16 category JSONs
{
  const zDir = `${ZENTRYO}/src/data/products`;
  let n = 0;
  for (const f of fs.readdirSync(zDir)) {
    if (!f.endsWith('.json')) continue;
    const arr = JSON.parse(fs.readFileSync(path.join(zDir, f), 'utf8'));
    for (const p of arr) {
      if (addRecord({
        partNumber: p.mpn || p.sku,
        title: p.name,
        brand: p.brand || p.manufacturer,
        category: p.category,
        description: p.shortDescription || p.description,
        keywords: Array.isArray(p.seoKeywords) ? p.seoKeywords.join(' ') : p.subcategory,
        availability: p.availability === 'in-stock' ? 'In Stock' : p.availability === 'low-stock' ? 'Low Stock' : 'Quote on Request',
        specs: p.technicalSpecifications,
        source: 'zentryo',
      })) n++;
    }
  }
  console.log(`6. Zentryo existing 16 JSONs: +${n}`);
}

// Populate rollup tables
const insCat = db.prepare('INSERT INTO categories (slug, name, short, description, icon, count) VALUES (?, ?, ?, ?, ?, ?)');
for (const c of TAXONOMY) {
  insCat.run(c.slug, c.name, c.short, c.description, c.icon, catCounts.get(c.slug) || 0);
}

const insType = db.prepare('INSERT INTO category_types (category_slug, type_slug, type_name, count) VALUES (?, ?, ?, ?)');
for (const t of typeCounts.values()) {
  insType.run(t.cat, t.slug, t.name, t.count);
}

const insBrand = db.prepare('INSERT INTO brands (slug, name, brand_group, count, categories_json) VALUES (?, ?, ?, ?, ?)');
for (const b of brandCounts.values()) {
  const grp = BRAND_GROUPS[b.slug] || 'Industrial & OEM';
  const cats = Array.from(brandCats.get(b.slug) || []);
  insBrand.run(b.slug, b.name, grp, b.count, JSON.stringify(cats));
}

db.exec('COMMIT');

console.log(`Total unique parts inserted: ${totalInserted.toLocaleString()}`);
console.log('Building B-tree indexes & FTS5 search index...');

db.exec(`
  CREATE INDEX idx_products_cat ON products(category_slug);
  CREATE INDEX idx_products_cat_type ON products(category_slug, type_slug);
  CREATE INDEX idx_products_brand ON products(brand_slug);
  CREATE INDEX idx_products_part ON products(part_number);
  CREATE INDEX idx_products_tier ON products(tier, quality_score DESC);
  CREATE INDEX idx_products_source ON products(source);

  CREATE VIRTUAL TABLE products_fts USING fts5(
    part_number,
    display_title,
    brand,
    category,
    type,
    keywords,
    content='products',
    content_rowid='id',
    tokenize='porter ascii'
  );
  INSERT INTO products_fts(products_fts) VALUES('rebuild');
`);

db.close();
const mb = (fs.statSync(DB_PATH).size / 1024 / 1024).toFixed(2);
console.log(`DONE! ${DB_PATH} (${mb} MB) with ${totalInserted.toLocaleString()} unique indexed products.`);
