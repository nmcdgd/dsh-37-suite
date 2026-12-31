// Build the installable bundle: merge palette + template, copy wallpaper asset.
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const task = join(here, '..');
const out = join(task, 'dsh-skin-antigravity-37');

const tokensSrc = JSON.parse(readFileSync(join(task, '_research', 'theme-vars.json'), 'utf8'));
const custom = JSON.parse(readFileSync(join(task, 'src', 'palette.overrides.json'), 'utf8')).tokens;
const nightCustom = JSON.parse(readFileSync(join(task, 'src', 'palette.night.overrides.json'), 'utf8')).tokens;

const finalTokens = {};
for (const [name, pair] of Object.entries(tokensSrc)) {
  if (pair && typeof pair.light === 'string' && pair.light.length > 0) {
    finalTokens[name] = { light: pair.light, dark: pair.light };
  }
}
let customCount = 0;
for (const [name, value] of Object.entries(custom)) {
  if (name.startsWith('_')) continue;
  finalTokens[name] = { light: value, dark: value };
  customCount++;
}

/* 星云紫夜层：以宿主自带 dark 调色板为基线，再叠加夜间玻璃定制。 */
const nightTokens = {};
let nightBaseCount = 0;
for (const [name, pair] of Object.entries(tokensSrc)) {
  if (pair && typeof pair.dark === 'string' && pair.dark.length > 0) {
    nightTokens[name] = { light: pair.dark, dark: pair.dark };
    nightBaseCount++;
  }
}
let nightCustomCount = 0;
for (const [name, value] of Object.entries(nightCustom)) {
  if (name.startsWith('_')) continue;
  nightTokens[name] = { light: value, dark: value };
  nightCustomCount++;
}

const template = readFileSync(join(task, 'src', 'client.template.js'), 'utf8');
if (!template.includes('/*__TOKENS_JSON__*/')) throw new Error('token placeholder missing in template');
if (!template.includes('/*__NIGHT_TOKENS_JSON__*/')) throw new Error('night token placeholder missing in template');
const client = template
  .replace('/*__TOKENS_JSON__*/', () => JSON.stringify(finalTokens, null, 2))
  .replace('/*__NIGHT_TOKENS_JSON__*/', () => JSON.stringify(nightTokens, null, 2));

mkdirSync(join(out, 'assets'), { recursive: true });
writeFileSync(join(out, 'client.js'), client, 'utf8');

const wallpaper = join(task, 'src', 'wallpaper.html');
if (!existsSync(wallpaper)) throw new Error('src/wallpaper.html missing');
copyFileSync(wallpaper, join(out, 'assets', 'wallpaper.html'));

console.log(`client.js ${client.length} bytes; day tokens base=${Object.keys(tokensSrc).filter((k) => tokensSrc[k].light).length} custom=${customCount} final=${Object.keys(finalTokens).length}; night tokens base=${nightBaseCount} custom=${nightCustomCount} final=${Object.keys(nightTokens).length}; wallpaper ${readFileSync(wallpaper).length} bytes`);
