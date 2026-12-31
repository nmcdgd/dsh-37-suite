// Build-time adapter: ask Obsidian Prism's own clawd-mascot rig for the cat / whale frames
// we use, then bake them into plain rect runs for our DOM/SVG companion prototype.
// Source: https://github.com/RMvdesi/obsidian-prism (GPL-3.0-only), vendor/clawd-mascot/rig.
// The reference checkout lives under _research/obsidian-prism-ref and is NOT loaded in DSH.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const refRoot = join(root, '..', '_research', 'obsidian-prism-ref', 'src', 'vendor', 'clawd-mascot', 'rig');
const require = createRequire(import.meta.url);
const base = require(join(refRoot, '01-palettes-and-habitat.js'))();
const atlas = require(join(refRoot, '02-sprite-atlas.js'))(base);
const pose = require(join(refRoot, '04-pose-and-physics.js'))({}, base, atlas);

const JOBS = {
  cat: {
    // name: [poseKey, tickIdx, opts]
    idle0: ['idle', 0, {}],
    idle1: ['idle', 1, {}],
    idle2: ['idle', 2, {}],
    idle3: ['idle', 3, {}],
    blink: ['idle', 0, { blinkStage: 'closed' }],
    earL: ['idle', 0, { earTwitch: 'L' }],
    earR: ['idle', 0, { earTwitch: 'R' }],
    pet: ['pet', 1, {}],
    happy: ['happy', 1, {}],
    tilt: ['tilt', 0, {}],
    salute: ['salute', 0, {}],
    wow: ['wow', 1, {}],
    walkA: ['walk', 0, { dir: 'right' }],
    walkB: ['walk', 2, { dir: 'right' }]
  },
  whale: {
    idle0: ['idle', 0, {}],
    idle1: ['idle', 1, {}],
    idle2: ['idle', 2, {}],
    idle3: ['idle', 3, {}],
    blink: ['idle', 0, { blinkStage: 'closed' }],
    happy: ['happy', 1, {}],
    happy0: ['happy', 0, {}],
    spout0: ['whaleSpout', 0, {}],
    spout1: ['whaleSpout', 1, {}],
    spout2: ['whaleSpout', 2, {}],
    wow0: ['wow', 0, {}],
    wow1: ['wow', 1, {}],
    salute: ['salute', 0, {}],
    pet: ['pet', 1, {}]
  }
};

function compose(kind, poseKey, tickIdx, opts) {
  const layers = pose.buildClipLayers(kind, poseKey, tickIdx, opts);
  const cells = new Map();
  for (const layer of layers) {
    if (!layer || !Array.isArray(layer.rows)) continue;
    for (let ry = 0; ry < layer.rows.length; ry++) {
      const row = layer.rows[ry];
      for (let rx = 0; rx < row.length; rx++) {
        const ch = row[rx];
        if (ch === '.' || ch === ' ') continue;
        cells.set(`${layer.ox + rx},${layer.oy + ry}`, ch);
      }
    }
  }
  return cells;
}

const out = { source: 'RMvdesi/obsidian-prism vendor/clawd-mascot/rig (GPL-3.0-only)', px: base.PX, frames: {} };
for (const kind of ['cat', 'whale']) {
  const built = {};
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [name, [pk, tick, opts]] of Object.entries(JOBS[kind])) {
    const cells = compose(kind, pk, tick, opts);
    // Drop floating emoji/symbol layers (heart, spark, ?, !): our skin draws its own pixel FX.
    // Keep the pet body, tail, spout and original pose. Core vertical limits:
    //   cat: ears start at y=-1; whale: spout starts at y=-5.
    const coreMinY = kind === 'cat' ? -1 : -5;
    const filtered = new Map();
    for (const [key, ch] of cells) {
      const [x, y] = key.split(',').map(Number);
      if (y < coreMinY) continue;
      filtered.set(key, ch);
    }
    built[name] = filtered;
    for (const key of filtered.keys()) {
      const [x, y] = key.split(',').map(Number);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  const width = maxX - minX + 1, height = maxY - minY + 1;
  const frames = {};
  let used = new Set();
  for (const [name, cells] of Object.entries(built)) {
    // horizontal run-length encode same-char cells
    const rects = [];
    const byRow = new Map();
    for (const [key, ch] of cells) {
      const [x, y] = key.split(',').map(Number);
      if (!byRow.has(y)) byRow.set(y, []);
      byRow.get(y).push([x, ch]);
    }
    for (const y of [...byRow.keys()].sort((a, b) => a - b)) {
      const arr = byRow.get(y).sort((a, b) => a[0] - b[0]);
      let i = 0;
      while (i < arr.length) {
        const x0 = arr[i][0], ch = arr[i][1];
        let j = i + 1;
        while (j < arr.length && arr[j][1] === ch && arr[j][0] === arr[j - 1][0] + 1) j++;
        rects.push([ch, x0 - minX, y - minY, j - i, 1]);
        used.add(ch);
        i = j;
      }
    }
    frames[name] = rects;
  }
  const palette = {};
  for (const ch of used) palette[ch] = base.PALETTES[kind][ch];
  out.frames[kind] = { width, height, minX, minY, palette, frames };
  console.log(kind, 'bounds', minX, minY, maxX, maxY, '=>', width + 'x' + height, 'at px', base.PX, '=', width * base.PX + 'x' + height * base.PX, 'chars', [...used].join(''));
}
writeFileSync(join(root, 'src', 'prism-frames.json'), JSON.stringify(out));
console.log('wrote src/prism-frames.json', JSON.stringify(out).length, 'bytes');
