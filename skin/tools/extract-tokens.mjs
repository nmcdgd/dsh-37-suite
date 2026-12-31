// Parse the installed DSH design token sheets into a light/dark value map.
// Usage: node tools/extract-tokens.mjs <design-platform.css> <out.json>
import { readFileSync, writeFileSync } from 'node:fs';

const [, , cssPath, outPath] = process.argv;
if (!cssPath || !outPath) {
  console.error('usage: node extract-tokens.mjs <design-platform.css> <out.json>');
  process.exit(2);
}
const raw = readFileSync(cssPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const blockRe = /([^{}]+)\{([^{}]*)\}/g;
const light = {};
const dark = {};
let m;
while ((m = blockRe.exec(raw)) !== null) {
  const selector = m[1].replace(/\s+/g, ' ').trim();
  const body = m[2];
  const isDark = /body\[data-ds-dark-theme\]/.test(selector);
  const isLight = selector === 'body';
  if (!isDark && !isLight) continue;
  const target = isDark ? dark : light;
  const varRe = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let v;
  while ((v = varRe.exec(body)) !== null) target[v[1]] = v[2].replace(/\s+/g, ' ').trim();
}
const all = [...new Set([...Object.keys(light), ...Object.keys(dark)])].sort();
const result = {};
for (const k of all) result[k] = { light: light[k] ?? null, dark: dark[k] ?? null };
writeFileSync(outPath, JSON.stringify(result, null, 1));
console.log(`light=${Object.keys(light).length} dark=${Object.keys(dark).length} total=${all.length}`);
const darkOnlyAlias = Object.keys(dark).filter((k) => k.startsWith('--dsw-alias-') && !(k in light));
console.log('dark-only alias:', darkOnlyAlias.length ? darkOnlyAlias.join(', ') : '(none)');
