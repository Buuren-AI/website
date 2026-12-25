/* Maakt de kaartdata: Nederland en de kust bij New York voor de zeebeelden (geo.json + kustkaarten)
   en alle landen in lengte/breedte voor de wereldbol (atlas.json). Gebruik: npm run geo */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { deflateSync } from 'node:zlib';
import * as topo from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import { geoConicEqualArea, geoMercator } from 'd3-geo';

const require = createRequire(import.meta.url);
const world = JSON.parse(readFileSync(require.resolve('world-atlas/countries-50m.json')));
const pre = presimplify(world);

/* wereld: x oost, z zuid; Rotterdam op 0,0; New York op NA_NY */
const NA_NY = [-250, 14], NA_KM = 27.5;
const na = geoConicEqualArea().parallels([20, 60]).rotate([92, 0]).scale(6371 / NA_KM).translate([0, 0]);
const ny0 = na([-74, 40.6]);
const pNA = ll => { const p = na(ll); return [p[0] - ny0[0] + NA_NY[0], p[1] - ny0[1] + NA_NY[1]]; };
const nl = geoMercator().scale(6371 / 5.4 / Math.cos(52 * Math.PI / 180) * Math.cos(52 * Math.PI / 180) * 1.6).translate([0, 0]);
const r0 = nl([4.02, 51.98]);
const pNL = ll => { const p = nl(ll); return [p[0] - r0[0], p[1] - r0[1]]; };

const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] * r[i][1] - r[i][0] * r[j][1]); return a / 2; };
function shapes(id, minW, proj, minA, clip) {
  const t = simplify(pre, minW);
  const o = t.objects.countries.geometries.find(g => String(g.id) === id);
  const f = topo.feature(t, o).geometry;
  const polys = f.type === 'Polygon' ? [f.coordinates] : f.coordinates;
  const out = [];
  for (const poly of polys) {
    if (clip && !clip(poly[0])) continue;
    const rings = poly.map(r => r.slice(0, -1).map(proj)).filter((r, i) => r.length > 2 && Math.abs(area(r)) > (i ? minA * 2 : minA));
    if (!rings.length || Math.abs(area(poly[0].slice(0, -1).map(proj))) < minA) continue;
    out.push(rings.map(r => r.map(p => p.map(v => Math.round(v * 100) / 100))));
  }
  return out;
}
const inBox = (w, s, e, n) => r => r.every(([x, y]) => x > w && x < e && y > s && y < n);
const NAW = 0.012;
const land = {
  can: shapes('124', NAW, pNA, 5, inBox(-142, 41, -50, 77)),
  usa: shapes('840', NAW, pNA, 5, inBox(-170, 20, -60, 72)),
  mex: shapes('484', NAW, pNA, 2, null),
  cam: ['320', '084', '340', '222', '558', '188', '591', '192', '214', '332'].flatMap(i => shapes(i, NAW, pNA, 1.5, null)),
  nld: shapes('528', 0.00025, pNL, 0.6, inBox(3, 50, 8, 54)),
  nei: ['056', '276'].flatMap(i => shapes(i, 0.002, pNL, 4, inBox(2, 47, 16, 56)))
};
for (const k in land) console.log(k, land[k].length, land[k].flat().reduce((s, r) => s + r.length, 0));

const P = {
  can: { halifax: [-63.6, 44.6], toronto: [-79.6, 44], montreal: [-73.6, 45.7], vancouver: [-122.6, 49.6], calgary: [-114, 51], winnipeg: [-97.1, 50.1], quebec: [-71.8, 48.6], sudbury: [-81, 47], saskatoon: [-106.6, 52.4], leamington: [-81.2, 43.2], label: [-100, 57] },
  usa: { newyork: [-74.6, 41], houston: [-95.6, 30.2], miami: [-81, 27], chicago: [-88, 41.4], sanfrancisco: [-121, 37.4], boston: [-72, 42.8], iowa: [-94, 42], kansas: [-99, 38], detroit: [-84, 42], neworleans: [-91, 31], texas: [-101, 32.6], losangeles: [-117, 34.2], label: [-99, 39] },
  mex: { veracruz: [-96.5, 19.3], cdmx: [-99.4, 19.8], monterrey: [-100.4, 25.6], queretaro: [-100.8, 21.4], guadalajara: [-103.6, 20.8], tijuana: [-115.8, 31.6], sonora: [-110.6, 29.6], chihuahua: [-106, 28.4], puebla: [-97.8, 18.4], yucatan: [-89.4, 20.4], sinaloa: [-107, 25], label: [-102, 23] }
};
const places = {};
for (const c in P) { places[c] = {}; for (const k in P[c]) places[c][k] = pNA(P[c][k]).map(v => +v.toFixed(2)); }
places.nld = {};
for (const [k, ll] of Object.entries({ rotterdam: [4.35, 51.93], maasvlakte: [4.08, 51.94], amsterdam: [4.9, 52.37], westland: [4.24, 52.0], denhaag: [4.33, 52.09], bollen: [4.55, 52.28], alkmaar: [4.78, 52.62], flevo: [5.55, 52.5], friesland: [5.75, 53.1], groningen: [6.6, 53.2], twente: [6.7, 52.3], utrecht: [5.12, 52.08], eindhoven: [5.45, 51.45], kinderdijk: [4.66, 51.86], zeeland: [3.85, 51.5], veluwe: [5.85, 52.2] })) places.nld[k] = pNL(ll).map(v => +v.toFixed(2));

/* afstandskaart: 0..1, 0.5 = kustlijn */
function crc(buf) { let c, t = crc.t ||= Array.from({ length: 256 }, (_, n) => { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; }); c = ~0; for (const b of buf) c = t[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; }
function png(w, h, data) {
  const ch = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length); b.write(t, 4); d.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const hd = Buffer.alloc(13); hd.writeUInt32BE(w); hd.writeUInt32BE(h, 4); hd.set([8, 0, 0, 0, 0], 8);
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w + 1)] = 1; for (let x = 0; x < w; x++) raw[y * (w + 1) + 1 + x] = (data[y * w + x] - (x ? data[y * w + x - 1] : 0)) & 255; }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), ch('IHDR', hd), ch('IDAT', deflateSync(raw, { level: 9 })), ch('IEND', Buffer.alloc(0))]);
}
function sdf(keys, box, w, h, range) {
  const polys = keys.flatMap(k => land[k]);
  const [x0, z0, x1, z1] = box, dx = (x1 - x0) / w, dz = (z1 - z0) / h;
  const inside = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) {
    const z = z0 + (j + .5) * dz;
    for (const poly of polys) {
      const xs = [];
      for (const r of poly) for (let i = 0, k = r.length - 1; i < r.length; k = i++) if ((r[i][1] > z) !== (r[k][1] > z)) xs.push(r[i][0] + (z - r[i][1]) / (r[k][1] - r[i][1]) * (r[k][0] - r[i][0]));
      xs.sort((a, b) => a - b);
      for (let q = 0; q + 1 < xs.length; q += 2) for (let i = Math.max(0, Math.ceil((xs[q] - x0) / dx - .5)); i < w && x0 + (i + .5) * dx < xs[q + 1]; i++) inside[j * w + i] = 1;
    }
  }
  const segs = polys.flat().flatMap(r => r.map((p, i) => [p, r[(i + 1) % r.length]]));
  const d = new Float32Array(w * h).fill(range);
  for (const [a, b] of segs) {
    const i0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - range - x0) / dx)), i1 = Math.min(w - 1, Math.ceil((Math.max(a[0], b[0]) + range - x0) / dx));
    const j0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - range - z0) / dz)), j1 = Math.min(h - 1, Math.ceil((Math.max(a[1], b[1]) + range - z0) / dz));
    const vx = b[0] - a[0], vz = b[1] - a[1], L = vx * vx + vz * vz || 1e-9;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = x0 + (i + .5) * dx - a[0], pz = z0 + (j + .5) * dz - a[1];
      const t = Math.max(0, Math.min(1, (px * vx + pz * vz) / L)), e = Math.hypot(px - t * vx, pz - t * vz);
      if (e < d[j * w + i]) d[j * w + i] = e;
    }
  }
  return png(w, h, Uint8Array.from(d, (v, i) => Math.round(127.5 + (inside[i] ? 1 : -1) * Math.min(1, v / range) * 127.5)));
}
const boxNA = [-480, -190, -160, 230], boxNL = [-48, -97, 122, 73];
const out = new URL('../../public/assets/sea/', import.meta.url);
writeFileSync(new URL('coast-na.png', out), sdf(['can', 'usa', 'mex', 'cam'], boxNA, 448, 588, 14));
writeFileSync(new URL('coast-nl.png', out), sdf(['nld', 'nei'], boxNL, 256, 256, 8));
writeFileSync(new URL('../world/geo.json', import.meta.url), JSON.stringify({ land: { can: land.can, usa: land.usa, nld: land.nld, nei: land.nei }, places: { nld: places.nld }, boxNA, boxNL }));
let b = [1e9, 1e9, -1e9, -1e9]; for (const k of ['can', 'usa', 'mex', 'cam']) for (const r of land[k].flat()) for (const p of r) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])];
console.log('NA', b); console.log(places);
b = [1e9, 1e9, -1e9, -1e9]; for (const r of land.nld.flat()) for (const p of r) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; console.log('NL', b);

/* wereldbol: alle landen, gegroepeerd. 'later' = Midden- en Zuid-Amerika en het Caribisch gebied */
const LATER = new Set(['032', '068', '076', '152', '170', '218', '328', '600', '604', '740', '858', '862', '238', '254', '084', '188', '222', '320', '340', '558', '591', '192', '214', '332', '388', '630', '044', '780']);
const KEY = { '124': 'can', '840': 'usa', '484': 'mex', '528': 'nld' }, atlas = { can: [], usa: [], mex: [], nld: [], later: [], rest: [] };
/* ringen over de datumgrens doortellen voorbij 180 graden, anders loopt er een baan om de hele bol */
const unwrap = r => { let o = 0; return r.map((p, i) => { if (i) { const d = p[0] - r[i - 1][0]; if (d > 180) o -= 360; if (d < -180) o += 360; } return [p[0] + o, p[1]]; }); };
const coarse = simplify(pre, .03), rough = simplify(pre, .14), fine = simplify(pre, .001);
for (const o of world.objects.countries.geometries) {
  const id = String(o.id); if (id === '010') continue; const key = KEY[id] || (LATER.has(id) ? 'later' : 'rest'), t = key === 'nld' ? fine : key === 'rest' ? rough : coarse;
  const f = topo.feature(t, t.objects.countries.geometries[world.objects.countries.geometries.indexOf(o)]).geometry; if (!f) continue;
  for (const poly of f.type === 'Polygon' ? [f.coordinates] : f.coordinates) {
    const rings = poly.map(r => unwrap(r.slice(0, -1)).map(p => p.map(v => +v.toFixed(2)))).filter((r, i) => r.length > 2 && Math.abs(area(r)) > (key === 'nld' ? .02 : i ? 1.2 : .45));
    if (rings.length && Math.abs(area(poly[0])) > (key === 'nld' ? .02 : .45) && !(key === 'nld' && poly[0][0][0] < 0)) atlas[key].push(rings);
  }
}
writeFileSync(new URL('../world/atlas.json', import.meta.url), JSON.stringify(atlas));
for (const k in atlas) console.log('atlas', k, atlas[k].length, atlas[k].flat().reduce((s, r) => s + r.length, 0));
