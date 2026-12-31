// Build dsh-companion-37/client.js from the readable template + baked Obsidian Prism pixel frames.
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const template = readFileSync(join(root, 'src', 'companion.template.js'), 'utf8');
if (!template.includes('/*__FRAMES_JSON__*/')) throw new Error('frame placeholder missing');
const frames = JSON.parse(readFileSync(join(root, 'src', 'prism-frames.json'), 'utf8'));
const client = template.replace('/*__FRAMES_JSON__*/', () => JSON.stringify(frames));
writeFileSync(join(root, 'client.js'), client, 'utf8');
console.log(`client.js ${client.length} bytes; frame sets: ${Object.keys(frames.frames).join(', ')}; px=${frames.px}`);
