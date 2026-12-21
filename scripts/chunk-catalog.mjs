import fs from 'node:fs';
import path from 'node:path';

const CHUNK_SIZE = 20 * 1024 * 1024; // 20 MB per chunk (well below GitHub 50 MB warning)
const DB_PATH = path.join(process.cwd(), 'data', 'catalog.db');
const CHUNKS_DIR = path.join(process.cwd(), 'data', 'catalog-chunks');

if (!fs.existsSync(DB_PATH)) {
  console.error(`Missing ${DB_PATH}`);
  process.exit(1);
}

fs.rmSync(CHUNKS_DIR, { recursive: true, force: true });
fs.mkdirSync(CHUNKS_DIR, { recursive: true });

const totalSize = fs.statSync(DB_PATH).size;
const fd = fs.openSync(DB_PATH, 'r');
const buf = Buffer.allocUnsafe(CHUNK_SIZE);
let part = 0;
let offset = 0;
const parts = [];

while (offset < totalSize) {
  const bytesRead = fs.readSync(fd, buf, 0, Math.min(CHUNK_SIZE, totalSize - offset), offset);
  if (bytesRead <= 0) break;
  const name = `catalog.db.part${String(part).padStart(2, '0')}`;
  const outPath = path.join(CHUNKS_DIR, name);
  fs.writeFileSync(outPath, buf.subarray(0, bytesRead));
  parts.push({ name, bytes: bytesRead });
  console.log(`Wrote ${name} (${(bytesRead / 1024 / 1024).toFixed(2)} MB)`);
  offset += bytesRead;
  part++;
}
fs.closeSync(fd);

fs.writeFileSync(
  path.join(CHUNKS_DIR, 'manifest.json'),
  JSON.stringify({ file: 'catalog.db', totalBytes: totalSize, chunkSize: CHUNK_SIZE, parts }, null, 2) + '\n'
);
console.log(`Done: ${parts.length} chunks totaling ${(totalSize / 1024 / 1024).toFixed(2)} MB.`);
