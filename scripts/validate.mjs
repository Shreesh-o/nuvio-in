import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');
const PROVIDERS_DIR = path.join(ROOT, 'providers');

const REQUIRED_FIELDS = [
  'id',
  'name',
  'description',
  'version',
  'supportedTypes',
  'filename',
  'enabled',
  'formats',
  'contentLanguage'
];

function fail(msg) {
  console.error(`ERROR: ${msg}`);
  process.exit(1);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
} catch (err) {
  fail(`Invalid manifest.json: ${err.message}`);
}

if (!manifest || typeof manifest !== 'object' || !Array.isArray(manifest.scrapers)) {
  fail('manifest.json must contain a "scrapers" array');
}

const seenIds = new Set();
const referencedFiles = new Set();

for (const s of manifest.scrapers) {
  for (const field of REQUIRED_FIELDS) {
    if (s[field] === undefined || s[field] === null || s[field] === '') {
      fail(`Scraper "${s.id || 'unknown'}" is missing required field "${field}"`);
    }
  }
  if (!Array.isArray(s.supportedTypes) || s.supportedTypes.length === 0) {
    fail(`Scraper "${s.id}" must define non-empty supportedTypes`);
  }
  if (!Array.isArray(s.formats) || s.formats.length === 0) {
    fail(`Scraper "${s.id}" must define non-empty formats`);
  }
  if (!Array.isArray(s.contentLanguage) || s.contentLanguage.length === 0) {
    fail(`Scraper "${s.id}" must define non-empty contentLanguage`);
  }
  if (typeof s.enabled !== 'boolean') {
    fail(`Scraper "${s.id}" enabled field must be boolean`);
  }
  if (seenIds.has(s.id)) {
    fail(`Duplicate scraper id "${s.id}"`);
  }
  seenIds.add(s.id);

  const resolved = path.resolve(ROOT, s.filename);
  if (!resolved.startsWith(PROVIDERS_DIR + path.sep)) {
    fail(`Scraper "${s.id}" filename must point inside providers/: ${s.filename}`);
  }
  if (!fs.existsSync(resolved)) {
    fail(`Missing provider file for "${s.id}": ${s.filename}`);
  }
  referencedFiles.add(path.basename(resolved));

  try {
    execFileSync(process.execPath, ['--check', resolved], { stdio: 'pipe' });
  } catch (err) {
    fail(`Syntax check failed for ${s.filename}: ${err.stderr?.toString() || err.message}`);
  }
}

const diskFiles = fs.readdirSync(PROVIDERS_DIR).filter((f) => f.endsWith('.js')).sort();
for (const file of diskFiles) {
  if (!referencedFiles.has(file)) {
    fail(`Unreferenced provider file in providers/: ${file}`);
  }
}

console.log(`OK: Validated ${manifest.scrapers.length} providers in manifest.json (syntax, paths, required fields, unique IDs).`);
