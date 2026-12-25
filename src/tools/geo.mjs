/* Maakt de kaartdata voor de 3D-wereld: landvormen in wereldcoördinaten,
   plaatsen, en per gebied een afstandskaart tot de kust (voor de branding).
   Gebruik: npm run geo */
import { readFileSync, writeFileSync } from 'node:fs';
import { pack } from '../world/pack.js';
import { createRequire } from 'node:module';
import { deflateSync } from 'node:zlib';
import * as topo from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import { geoAzimuthalEqualArea, geoConicEqualArea, geoMercator } from 'd3-geo';

const require = createRequire(import.meta.url);
const world = JSON.parse(readFileSync(require.resolve('world-atlas/countries-50m.json')));
const pre = presimplify(world);

/* wereld: x oost, z zuid; Rotterdam op 0,0; New York op NA_NY */
const NA_NY = [-250, 14], NA_KM = 27.5;
const na = geoConicEqualArea().parallels([20, 60]).rotate([92, 0]).scale(6371 / NA_KM).translate([0, 0]);
const ny0 = na([-74, 40.6]);
const pNA = ll => { const p = na(ll); return [p[0] - ny0[0] + NA_NY[0], p[1] - ny0[1] + NA_NY[1]]; };
/* Zuid-Amerika: eigen projectie op dezelfde schaal (de kegel hierboven trekt het zuiden scheef), gedraaid en geschoven tot het op Panama aansluit */
const sa = geoAzimuthalEqualArea().rotate([60, 18]).scale(6371 / NA_KM).translate([0, 0]), JOIN = [-77.35, 8.3], TURN = -.04;
const turn = ([x, z]) => [x * Math.cos(TURN) - z * Math.sin(TURN), x * Math.sin(TURN) + z * Math.cos(TURN)];
const j0 = turn(sa(JOIN)), j1 = pNA(JOIN);
const pSA = ll => { const p = turn(sa(ll)); return [p[0] - j0[0] + j1[0], p[1] - j0[1] + j1[1]]; };
/* Europa, Afrika en Azië: zelfde schaal, met Rotterdam op OW. Zo klopt de breedtegraad met Panama en blijft de Atlantische Oceaan open.
   De grote Nederlandse kaart (nld, nei) is voor de eerste scènes; daarna neemt deze kaart het over. */
const OW = [75, -28], ow = geoAzimuthalEqualArea().rotate([-18, -18]).scale(6371 / NA_KM).translate([0, 0]), o0 = ow([4.1, 51.97]);
const pOW = ll => { const p = ow(ll); return [p[0] - o0[0] + OW[0], p[1] - o0[1] + OW[1]]; };
/* Groenland ligt aan de rand van beide kaarten: eigen projectie, zodat de vorm klopt */
const gr = geoAzimuthalEqualArea().rotate([42, -72]).scale(6371 / NA_KM).translate([-178, -112]), pGR = ll => gr(ll);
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
const NEW = new Set(['124', '840', '484', '304', '528', '010', '320', '084', '340', '222', '558', '188', '591', '192', '214', '332', '044', '630', '388', '032', '068', '076', '152', '170', '218', '328', '600', '604', '740', '780', '858', '862', '238', '239', '260']);
const land = {
  can: shapes('124', NAW, pNA, 5, inBox(-142, 41, -50, 84)),
  usa: shapes('840', NAW, pNA, 2, inBox(-172, 18, -60, 72)),
  mex: shapes('484', NAW, pNA, 2, null),
  cam: ['320', '084', '340', '222', '558', '188', '591', '192', '214', '332', '044', '630'].flatMap(i => shapes(i, NAW, pNA, 1.5, null)),
  sam: [...['032', '068', '076', '152', '170', '218', '328', '600', '604', '740', '780', '858', '862'].flatMap(i => shapes(i, NAW, pSA, 1.5, inBox(-83, -57, -33, 13.5))), ...shapes('250', NAW, pSA, 1.5, inBox(-56, 1, -50, 7))],
  grl: shapes('304', NAW, pGR, 4, null),
  hol: shapes('528', .002, pOW, .3, inBox(3, 50, 8, 54)),
  old: world.objects.countries.geometries.filter(g => g.id && !NEW.has(String(g.id))).flatMap(g => shapes(String(g.id), .03, pOW, 1.6, r => r.some(([x]) => x > -26) && r.every(([x, y]) => (x > -26 || y > 60) && !(x < -40 && y < 60)))),
  nld: shapes('528', 0.00025, pNL, 0.6, inBox(3, 50, 8, 54)),
  nei: ['056', '276'].flatMap(i => shapes(i, 0.00025, pNL, 4, inBox(2, 47, 16, 56)))
};
/* het IJsselmeer en het Markermeer staan als land in de brondata; hier met de hand getekend als gat in de kaart, met de Afsluitdijk en de Houtribdijk ertussen */
const LAKES = [
  [[5.07, 52.915], [5.17, 52.972], [5.27, 53.018], [5.35, 53.062], [5.4, 53.02], [5.385, 52.95], [5.34, 52.89], [5.4, 52.85], [5.52, 52.86], [5.68, 52.84], [5.62, 52.79], [5.58, 52.72], [5.565, 52.66], [5.62, 52.615], [5.8, 52.6], [5.81, 52.575], [5.64, 52.575], [5.53, 52.55], [5.46, 52.555], [5.38, 52.63], [5.315, 52.71], [5.21, 52.76], [5.12, 52.78], [5.1, 52.84]],
  [[5.27, 52.68], [5.35, 52.6], [5.41, 52.535], [5.38, 52.48], [5.27, 52.43], [5.15, 52.395], [5.13, 52.36], [5.09, 52.355], [5.06, 52.39], [5.08, 52.43], [5.1, 52.48], [5.07, 52.53], [5.1, 52.6], [5.12, 52.63], [5.19, 52.625]]
];
land.nld.sort((a, b) => Math.abs(area(b[0])) - Math.abs(area(a[0]))); for (const l of LAKES) land.nld[0].push(l.map(pNL).map(p => p.map(v => Math.round(v * 100) / 100)));
for (const k in land) console.log(k, land[k].length, land[k].flat().reduce((s, r) => s + r.length, 0));

const P = {
  can: { halifax: [-63.6, 44.6], toronto: [-79.6, 44], montreal: [-73.6, 45.7], vancouver: [-122.6, 49.6], calgary: [-114, 51], winnipeg: [-97.1, 50.1], quebec: [-71.8, 48.6], sudbury: [-81, 47], saskatoon: [-106.6, 52.4], leamington: [-81.2, 43.2], label: [-100, 57] },
  usa: { newyork: [-74.6, 41], houston: [-95.6, 30.2], miami: [-81, 27], chicago: [-88, 41.4], sanfrancisco: [-121, 37.4], boston: [-72, 42.8], iowa: [-94, 42], kansas: [-99, 38], detroit: [-84, 42], neworleans: [-91, 31], texas: [-101, 32.6], losangeles: [-117, 34.2], label: [-99, 39] },
  mex: { veracruz: [-96.5, 19.3], cdmx: [-99.4, 19.8], monterrey: [-100.4, 25.6], queretaro: [-100.8, 21.4], guadalajara: [-103.6, 20.8], tijuana: [-115.8, 31.6], sonora: [-110.6, 29.6], chihuahua: [-106, 28.4], puebla: [-97.8, 18.4], yucatan: [-89.4, 20.4], sinaloa: [-107, 25], label: [-102, 23] }
};
P.later = { label: [-60, -11] };
P.home = { label: [5.2, 52.2], mill: [5.9, 52.5], rotterdam: [4.5, 51.9] };
const places = {};
for (const c in P) { places[c] = {}; for (const k in P[c]) places[c][k] = (c === 'later' ? pSA : c === 'home' ? pOW : pNA)(P[c][k]).map(v => +v.toFixed(2)); }
places.nld = {};
for (const [k, ll] of Object.entries({ rotterdam: [4.35, 51.93], maasvlakte: [4.08, 51.94], amsterdam: [4.9, 52.37], westland: [4.24, 52.0], denhaag: [4.33, 52.09], bollen: [4.55, 52.28], alkmaar: [4.78, 52.62], flevo: [5.55, 52.5], friesland: [5.75, 53.1], groningen: [6.6, 53.2], twente: [6.7, 52.3], utrecht: [5.12, 52.08], eindhoven: [5.45, 51.45], kinderdijk: [4.66, 51.86], zeeland: [3.85, 51.5], veluwe: [5.85, 52.2] })) places.nld[k] = pNL(ll).map(v => +v.toFixed(2));
/* Nieuwe Waterweg, Maas en Waal: van de kust bij Hoek van Holland naar de Duitse grens */
places.rhine = [[4.06, 51.99], [4.14, 51.965], [4.25, 51.92], [4.36, 51.9], [4.49, 51.91], [4.63, 51.88], [4.8, 51.825], [4.97, 51.82], [5.2, 51.85], [5.43, 51.88], [5.65, 51.86], [5.87, 51.85], [6.0, 51.87], [6.14, 51.88]].map(ll => pNL(ll).map(v => +v.toFixed(2)));

/* bergketens als lijnen [lng,lat,hoogte] */
const ranges = {
  rockies: [[-134, 60, 6], [-128, 56.5, 7], [-122, 53.5, 8], [-117.5, 51.3, 9], [-114.5, 48.5, 8], [-111, 45, 7], [-108.5, 42, 7], [-106.3, 39.5, 8.5], [-106, 36.5, 6]],
  coast: [[-128, 54, 5], [-124.4, 51.2, 6.5], [-121.4, 48.3, 6], [-121.7, 44.5, 5], [-119.3, 38, 7], [-118.4, 36.2, 6]],
  appal: [[-71.3, 44.4, 2.6], [-75.5, 41.8, 2.2], [-79.3, 38.6, 2.8], [-83.2, 35.7, 3]],
  smocc: [[-108.8, 29.6, 4.5], [-107, 26.8, 5.5], [-105, 23.6, 5], [-103.9, 21.9, 4]],
  smori: [[-100, 24.4, 4], [-99.3, 22.4, 4.4], [-98, 20.6, 3.8]]
};
ranges.andes = [[-73.5, 7, 4], [-76.2, 3, 5], [-78.3, -1.5, 6], [-78.6, -7, 6], [-76, -11.5, 6.5], [-71.8, -14.8, 7], [-68.4, -18.5, 7], [-67.8, -23.5, 7.5], [-69.2, -29, 8], [-70, -33.5, 8], [-71, -39, 6], [-72.2, -45, 5.5], [-73, -50, 5]];
const ranges2 = { alps: [[6.6, 44.6, 3], [7.8, 46, 4.4], [11, 47, 4.2], [14, 47, 3]], scand: [[7, 60.5, 3], [10, 63, 3.2], [15, 67, 3.4], [19, 69, 3]], atlas: [[-8.4, 31, 3.6], [-4, 33.2, 3.2], [2, 35, 2.6], [7, 35.6, 2.4]], ethio: [[37, 13, 3.4], [38.6, 10, 4], [38, 7, 3.4]], drak: [[27, -31, 2.8], [29.2, -29, 3.6]], cauc: [[40, 43.6, 3.4], [44, 42.7, 4.4], [47, 41.8, 3.4]] };
Object.assign(ranges, ranges2);
const rng = {}; for (const k in ranges) rng[k] = ranges[k].map(([a, b, h]) => [...(k === 'andes' ? pSA : k in ranges2 ? pOW : pNA)([a, b]).map(v => +v.toFixed(2)), h]);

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
const boxNL = [-48, -97, 122, 73];
const ext = l => { const b = [1e9, 1e9, -1e9, -1e9]; for (const r of l.flat()) for (const p of r) for (const i of [0, 1]) { b[i] = Math.min(b[i], p[i]); b[i + 2] = Math.max(b[i + 2], p[i]); } return b; };
const boxSA = ext(land.sam).map((v, i) => Math.round(v + (i < 2 ? -17 : 17)));
const pad = l => ext(l).map((v, i) => Math.round(v + (i < 2 ? -17 : 17)));
const boxNA = pad([...land.can, ...land.usa, ...land.mex, ...land.cam, ...land.grl]), boxOW = pad([...land.old, ...land.hol]).map((v, i) => [Math.max(v, -120), Math.max(v, -240), Math.min(v, 330), Math.min(v, 360)][i]);
const size = (b, w) => [w, Math.round(w * (b[3] - b[1]) / (b[2] - b[0]))];
const out = new URL('../../public/assets/sea/', import.meta.url);
writeFileSync(new URL('coast-na.png', out), sdf(['can', 'usa', 'mex', 'cam', 'sam', 'grl'], boxNA, ...size(boxNA, 512), 14));
writeFileSync(new URL('coast-ow.png', out), sdf(['old', 'hol'], boxOW, ...size(boxOW, 560), 14));
writeFileSync(new URL('coast-sa.png', out), sdf(['sam', 'cam'], boxSA, ...size(boxSA, 352), 14));
writeFileSync(new URL('coast-nl.png', out), sdf(['nld', 'nei'], boxNL, 256, 256, 8));
writeFileSync(new URL('../world/geo.json', import.meta.url), JSON.stringify({ land: Object.fromEntries(Object.entries(land).map(([k, v]) => [k, pack(v, ['old', 'sam', 'grl', 'cam'].includes(k) ? .1 : .04)])), places, ranges: rng, boxNA, boxSA, boxOW, boxNL, rangeNA: 14, rangeNL: 8 }));
let b = [1e9, 1e9, -1e9, -1e9]; for (const k of ['can', 'usa', 'mex', 'cam']) for (const r of land[k].flat()) for (const p of r) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])];
console.log('NA', b, 'SA', boxSA, 'OW', boxOW, boxNA, 'groenland', ext(land.grl), 'afrika en europa', ext(land.old)); console.log(places);
b = [1e9, 1e9, -1e9, -1e9]; for (const r of land.nld.flat()) for (const p of r) b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; console.log('NL', b);
