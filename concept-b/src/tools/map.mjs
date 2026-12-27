/* Bakt de wereldkaart naar een raster van landcodes (0 zee, 1 land, 2 Canada, 3 VS, 4 Mexico, 5 Nederland).
   Het veld met pinnen leest dit raster; de kaart zelf hoeft daardoor niet naar de browser. Gebruik: npm run map */
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoContains, geoBounds } from 'd3-geo';
import { PLATE, unproject, project } from '../world/projection.js';
const W = 480, H = 280;
const world = JSON.parse(readFileSync(new URL('../../node_modules/world-atlas/countries-50m.json', import.meta.url)));
const OWN = { 124: 2, 840: 3, 484: 4, 528: 5 };
const fs = feature(world, world.objects.countries).features.filter(f => f.id !== '010').flatMap(f => {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  return polys.map(c => { const g = { type: 'Polygon', coordinates: c }; return { g, id: OWN[+f.id] || 1, b: geoBounds(g) }; });
});
const out = new Uint8Array(W * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const [lon, lat] = unproject((i + .5) / W * PLATE.w - PLATE.w / 2, (j + .5) / H * PLATE.h - PLATE.h / 2);
  for (const { g, id, b: [[w, s], [e, n]] } of fs) {
    if (lat < s || lat > n || (w <= e ? lon < w || lon > e : lon < w && lon > e)) continue;
    if (geoContains(g, [lon, lat])) { out[j * W + i] = id; break; }
  }
}
/* run-length: letter = code, getal = aantal */
let s = '', p = out[0], n = 0;
for (const v of [...out, 255]) { if (v === p) n++; else { s += 'abcdef'[p] + n; p = v; n = 1; } }
writeFileSync(new URL('../world/map.js', import.meta.url), `/* gemaakt door src/tools/map.mjs */\nexport const MW = ${W}, MH = ${H}, MAP = '${s}';\n`);
console.log(s.length, [1, 2, 3, 4, 5].map(c => out.filter(v => v === c).length));
for (let j = 0; j < H; j += 8) console.log(Array.from({ length: W / 4 }, (_, i) => ' .CUMN'[out[j * W + i * 4]]).join(''));
