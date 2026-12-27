/* Het huis van concept A: alle vlakken, zonstanden en camerastandpunten.
   Maten in meters. x = rechts, y = omhoog, de bezoeker loopt naar -z.
   Dit bestand wordt gedeeld door de browser (world.js) en de lichtberekening (bake.mjs). Verandert hier iets aan
   vlakken, kleuren of zonstand, draai dan opnieuw `npm run a:bake`. */

const hex = h => [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });

export const C = Object.fromEntries(Object.entries({
  wijn: '#84404a', roze: '#c9a096', oker: '#d8a05a', oranje: '#b4563f', paars: '#6d6a8c',
  kalk: '#cdc4bb', steen: '#bab1ac', deur: '#4a2430', water: '#3a3a50', licht: '#e6ddd3'
}).map(([k, v]) => [k, hex(v)]));

/* zones: elk deel van het huis heeft een eigen zonstand (richting naar de zon) en lucht */
const n = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
export const ZONES = [
  { id: 'hof', sun: n([.42, .66, -.8]), sunCol: [5.2, 3.9, 2.7], top: [.17, .28, .52], hor: [.86, .74, .66] },
  { id: 'galerij', sun: n([-14, 4.3, 0]), sunCol: [5.4, 3.8, 2.3], top: [.20, .28, .50], hor: [.84, .70, .62] },
  { id: 'water', sun: n([-.62, .5, -.55]), sunCol: [5.4, 3.9, 2.5], top: [.18, .28, .54], hor: [.92, .74, .64] },
  { id: 'terras', sun: n([.36, .15, -1]), sunCol: [6.6, 3.5, 1.7], top: [.20, .22, .46], hor: [1.35, .74, .46] }
];

export const DOORS = [-8, 0, 8];           // midden van de drie deuropeningen
export const DOOR_W = 3, DOOR_H = 7.5;
export const PLATES = [-33.5, -40.5, -47.5]; // drie platen aan de muur van de galerij
export const WINDOW = [-7, 6.8, -40.5];    // het raam waar het licht door valt
export const PLATE = [6.7, 2.7];
export const MONO = [-7.6, 0, 7.6], MONO_Z = -85;
export const STAIR = { x0: 6, x1: 18, z0: -102, n: 16, rise: .375, run: 1.375 };
export const FRAME = { x: 11, z: -139, w: 4.4, h: 8.4 };

/* zone, x0,x1, y0,y1, z0,z1, kleur, opties. skip = zijden die nooit te zien zijn (x X y Y z Z: klein = lage kant) */
const B = [];
const box = (zone, x0, x1, y0, y1, z0, z1, col, o = {}) => B.push({ zone, min: [x0, y0, z0], max: [x1, y1, z1], col: C[col], skip: o.skip || 'y', gloss: o.gloss || 0, d: o.d || .3 });

/* 0 voorhof met de drie deuren */
box(0, -46, 24, -1, 0, -1.2, 40, 'steen', { skip: 'yxXzZ', gloss: 1, d: .29 });
for (const [a, b] of [[-46, -9.5], [-6.5, -1.5], [1.5, 6.5], [9.5, 24]]) box(0, a, b, 0, DOOR_H, -1.2, 0, 'wijn', { skip: 'yY', d: .2 });
box(0, -46, 24, DOOR_H, 11, -1.2, 0, 'wijn', { skip: '', d: .25 });
box(0, -47, -46, 0, 6, -1.2, 40, 'roze');
box(0, 17, 18, 0, 15, 2.5, 22, 'oker', { d: .4 });
box(0, -21, -13, 0, .55, 1.6, 2.7, 'kalk', { d: .15 });
/* patio achter de deuren */
box(0, -17, 17, -1, 0, -24, -1.2, 'steen', { skip: 'yxXzZ', gloss: 1 });
box(0, -18, -17, 0, 7, -24, -1.2, 'oker');
box(0, 17, 18, 0, 7, -24, -1.2, 'roze');
box(0, -18, -2.5, 0, 6, -25, -24, 'roze', { skip: 'y' });
box(0, 2.5, 18, 0, 6, -25, -24, 'roze', { skip: 'y' });
box(0, -2.5, 2.5, 5, 6, -25, -24, 'roze', { skip: '' });

/* 1 galerij: een raam links, drie platen rechts */
box(1, -7, 7, -1, 0, -59, -24, 'steen', { skip: 'yxXzZ', gloss: 1, d: .22 });
box(1, 7, 8, 0, 9, -58, -25, 'roze', { d: .22 });
box(1, -8, -7, 0, 5.2, -58, -25, 'kalk', { d: .3 });
box(1, -8, -7, 8.4, 9, -58, -25, 'kalk', { skip: '', d: .3 });
box(1, -8, -7, 5.2, 8.4, -58, -42.1, 'kalk', { skip: 'yY', d: .25 });
box(1, -8, -7, 5.2, 8.4, -38.9, -25, 'kalk', { skip: 'yY', d: .25 });
box(1, -8, 5, 9, 9.6, -58, -27, 'kalk', { skip: '', d: .35 });
box(1, -8, -5.2, 0, 9, -59, -58, 'paars', { d: .25 });
box(1, -1.2, 8, 0, 9, -59, -58, 'paars', { d: .25 });
box(1, -5.2, -1.2, 5.4, 9, -59, -58, 'paars', { skip: '', d: .25 });
for (const z of PLATES) box(1, 6.7, 7, .7, 4.7, z - 2, z + 2, 'licht', { skip: 'X', d: .14 });

/* 2 waterhof met drie zuilen (de zuilen zelf bewegen en staan in world.js) */
box(2, -26, -25, 0, 7, -102, -59, 'oker', { d: .4 });
box(2, 25, 26, 0, 7, -102, -59, 'roze', { d: .4 });
box(2, -26, -8, 0, 7, -60, -59, 'paars', { d: .4 });
box(2, 8, 26, 0, 7, -60, -59, 'paars', { d: .4 });
box(2, -26, 5, 0, 10, -103, -102, 'wijn', { d: .35 });
box(2, 19, 26, 0, 10, -103, -102, 'wijn', { d: .35 });
box(2, 20, 25, 0, 14, -92, -91, 'oranje', { d: .35 });
box(2, 5, 19, -1, .12, -102, -98, 'kalk', { skip: 'y', d: .3 });
/* trap */
box(2, 5, 6, 0, 10.4, -124, -102, 'oranje', { d: .3 });
box(2, 18, 19, 0, 10.4, -124, -102, 'roze', { d: .3 });
for (let i = 0; i < STAIR.n; i++) box(2, STAIR.x0, STAIR.x1, 0, .12 + (i + 1) * (5.88 / 16), STAIR.z0 - (i + 1) * STAIR.run, STAIR.z0 - i * STAIR.run, 'kalk', { skip: 'yxXz', d: .25 });

/* 3 terras met de laatste deur */
box(3, -12, 36, 5, 6, -150, -124, 'steen', { skip: 'yXx', d: .3 });
box(3, FRAME.x - FRAME.w / 2 - 1.3, FRAME.x - FRAME.w / 2, 6, 6 + FRAME.h, FRAME.z - .8, FRAME.z, 'wijn', { d: .2 });
box(3, FRAME.x + FRAME.w / 2, FRAME.x + FRAME.w / 2 + 1.3, 6, 6 + FRAME.h, FRAME.z - .8, FRAME.z, 'wijn', { d: .2 });
box(3, FRAME.x - FRAME.w / 2 - 1.3, FRAME.x + FRAME.w / 2 + 1.3, 6 + FRAME.h, 6 + FRAME.h + 1.5, FRAME.z - .8, FRAME.z, 'wijn', { skip: '', d: .2 });
box(3, 24, 25, 6, 10, -150, -126, 'oker', { d: .4 });
export const BOXES = B;

/* elke zichtbare zijde krijgt een stukje van één lichtkaart */
export const ATLAS = 1024;
const FACES = [['x', 0, -1], ['X', 0, 1], ['y', 1, -1], ['Y', 1, 1], ['z', 2, -1], ['Z', 2, 1]];
export function charts() {
  const out = [];
  BOXES.forEach((b, i) => {
    for (const [k, ax, s] of FACES) {
      if (b.skip.includes(k)) continue;
      const u = (ax + 1) % 3, v = (ax + 2) % 3, su = b.max[u] - b.min[u], sv = b.max[v] - b.min[v];
      const nu = Math.max(4, Math.min(250, Math.ceil(su / b.d) + 1)), nv = Math.max(4, Math.min(250, Math.ceil(sv / b.d) + 1));
      out.push({ box: i, ax, s, u, v, nu, nv });
    }
  });
  /* planken: hoogste eerst */
  const ord = [...out].sort((a, b) => b.nv - a.nv || b.nu - a.nu);
  let x = 1, y = 1, h = 0;
  for (const c of ord) {
    if (x + c.nu + 2 > ATLAS) { x = 1; y += h + 2; h = 0; }
    c.px = x; c.py = y; x += c.nu + 2; h = Math.max(h, c.nv);
  }
  if (y + h + 1 > ATLAS) throw new Error('lichtkaart te klein: ' + (y + h));
  return out;
}
/* stand van een deur bij een oordeel: nu starten, voorbereiden, volgen, niet doen (graden) */
export const OPEN = [84, 48, 20, 0];
