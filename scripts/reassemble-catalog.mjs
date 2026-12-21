import fs from 'node:fs';
import path from 'node:path';

const DB_PATH = path.join(process.cwd(), 'data', 'catalog.db');
const CHUNKS_DIR = path.join(process.cwd(), 'data', 'catalog-chunks');
const MANIFEST_PATH = path.join(CHUNKS_DIR, 'manifest.json');

if (!fs.existsSync(MANIFEST_PATH)) {
  if (fs.existsSync(DB_PATH)) {
    process.exit(0);
  }
  console.error('Neither data/catalog.db nor data/catalog-chunks/manifest.json found.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
if (fs.existsSync(DB_PATH) && fs.statSync(DB_PATH).size === manifest.totalBytes) {
  process.exit(0);
}

console.log(`Reassembling data/catalog.db from ${manifest.parts.length} chunks...`);
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const outFd = fs.openSync(DB_PATH, 'w');
let written = 0;

for (const part of manifest.parts) {
  const partPath = path.join(CHUNKS_DIR, part.name);
  if (!fs.existsSync(partPath)) {
    fs.closeSync(outFd);
    console.error(`Missing chunk: ${partPath}`);
    process.exit(1);
  }
  const data = fs.readFileSync(partPath);
  fs.writeSync(outFd, data);
  written += data.length;
}
fs.closeSync(outFd);

if (written !== manifest.totalBytes) {
  console.error(`Size mismatch after reassembly: got ${written}, expected ${manifest.totalBytes}`);
  process.exit(1);
}

console.log(`Reassembled data/catalog.db (${(written / 1024 / 1024).toFixed(2)} MB).`);
