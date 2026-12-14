import {readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {readBundle} from './unity-bundle.mjs';

// Only bind an icon when the name resolves to one localization key.
const dir = process.argv[2];
if (!dir) throw Error('Indicare la cartella StandaloneWindows64 del gioco.');
const shared = readBundle(join(dir, 'localization-assets-shared_assets_all.bundle'));
const english = readBundle(join(dir, readdirSync(dir).find(f => f.startsWith('localization-string-tables-english'))));
const keys = new Map();
for (const match of shared.toString('latin1').matchAll(/[a-zA-Z0-9_]+_name\b/g)) {
  const at = match.index;
  if (at < 12 || shared.readUInt32LE(at - 4) !== match[0].length) continue;
  keys.set(shared.readBigUInt64LE(at - 12), match[0].slice(0, -5));
}
const names = new Map();
for (let at = 0; at + 12 < english.length; at += 4) {
  const key = keys.get(english.readBigUInt64LE(at));
  if (!key) continue;
  const length = english.readUInt32LE(at + 8);
  if (length < 1 || length > 128) continue;
  const name = english.toString('utf8', at + 12, at + 12 + length);
  if (!names.has(name)) names.set(name, new Set());
  names.get(name).add(key);
}
const art = {};
for (const table of ['items', 'cargo', 'vehicles']) {
  const rows = JSON.parse(readFileSync(new URL('../data/' + table + '.json', import.meta.url)));
  for (const row of rows) {
    const keys = names.get(row.name);
    if (keys?.size === 1 && rows.filter(r => r.name === row.name).length === 1) {
      art[row.id] = [...keys][0];
    }
  }
}
writeFileSync(new URL('../data/icons.json', import.meta.url), JSON.stringify(art, null, 2) + '\n');
console.log(Object.keys(art).length, 'nomi corrispondenti nel client');
