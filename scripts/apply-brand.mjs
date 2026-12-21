// Usage: node apply-brand.mjs <templateDir>
// Reads <templateDir>/brand.json and writes <templateDir>/brand.js (window.BRAND = {...}) which the template loads.
// Checks required keys listed in template.json -> "required" (dot paths) and refuses to continue if missing.
import fs from 'fs'; import path from 'path';
const dir = process.argv[2];
const bj = path.join(dir, 'brand.json');
if (!fs.existsSync(bj)) { console.error('missing ' + bj + ' (copy brand.example.json to brand.json and edit it)'); process.exit(1); }
const brand = JSON.parse(fs.readFileSync(bj, 'utf8'));
const tj = JSON.parse(fs.readFileSync(path.join(dir, 'template.json'), 'utf8'));
const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const bad = (tj.required || []).filter(k => { const v = get(brand, k); return v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length); });
if (bad.length) { console.error('brand.json is missing: ' + bad.join(', ')); process.exit(1); }
for (const [k, v] of Object.entries(brand)) if (/colou?r|^(ink|light|dark|accent|navy|grey|orange)$/i.test(k) && typeof v === 'string' && !/^#[0-9a-f]{3,8}$/i.test(v)) { console.error(`brand.json: "${k}" must be a hex colour like #FF5F00`); process.exit(1); }
fs.writeFileSync(path.join(dir, 'brand.js'), 'window.BRAND=' + JSON.stringify(brand, null, 1) + ';\n');
console.log('brand.js written');
