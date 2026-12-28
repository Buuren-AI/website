/* Controleert de kaart: elke pin staat op zijn land, de sterke streken liggen in Mexico, en het schip en de vaarroute blijven op zee.
   Gebruik: node src/tools/landcheck.mjs (zit in npm test) */
import { build } from 'esbuild'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { pathToFileURL } from 'node:url';
const root = new URL('../../', import.meta.url).pathname, dir = mkdtempSync(tmpdir() + '/buuren-land-'), file = dir + '/land.mjs';
await build({ stdin: { contents: `export * from './src/world/pins.js'; export * from './src/world/story.js';`, resolveDir: root }, bundle: true, format: 'esm', outfile: file, logLevel: 'error' });
const { makeLands, makeRoute, inside, SPOTS, SHIP, CH } = await import(pathToFileURL(file)); rmSync(dir, { recursive: true });
let fails = 0; const ok = (naam, bad, n = 1) => { const goed = !bad.length && n > 0; if (!goed) fails++; console.log(goed ? '  goed ' : '  FOUT ', naam, goed ? '' : JSON.stringify(bad.slice(0, 5))); };
for (const small of [false, true]) {
  const { f, polys } = makeLands(small), DEEL = { nld: ['nld'], nei: ['nei'], noord: ['usa', 'can'], rest: ['cam', 'sam', 'grl'], old: ['old'], hol: ['hol'], mex: ['mex'] };
  for (const k in DEEL) { const c = f[k].geometry.attributes.cell, bad = []; for (let i = 0; i < c.count; i++) if (!DEEL[k].some(p => inside(polys[p], c.getX(i), c.getY(i)))) bad.push([c.getX(i), c.getY(i)]); ok(`pinnen op het land: ${k}${small ? ', telefoon' : ''}`, bad, c.count); }
  if (small) continue;
  ok('sterke streken liggen in Mexico', Object.entries(SPOTS).flatMap(([s, l]) => l.filter(([p]) => !inside(polys.mex, ...p)).map(([p]) => [s, p])));
  const land = ['mex', 'usa', 'can', 'cam', 'sam', 'old'], nat = ([x, z]) => !land.some(k => inside(polys[k], x, z)), curve = makeRoute().userData.curve, bad = [];
  for (let i = 4; i <= 96; i++) { const p = curve.getPointAt(i / 100); if (!nat([p.x, p.z])) bad.push([i, +p.x.toFixed(1), +p.z.toFixed(1)]); } ok('de vaarroute blijft op zee', bad); ok('het schip ligt in elke scène op zee', SHIP.map((s, i) => [CH[i].id, s]).filter(([, s]) => !nat(s)));
}
process.exit(fails ? 1 : 0);
