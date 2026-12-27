/* Alle vormen die het veld kan aannemen, met per vorm de camera en het licht.
   Een vorm is een functie (x, z, k, uit): uit = [hoogte, warmte, toon (0 zee, 1 land), vloeibaar]. */
import { MAP, MW, MH } from './map.js';
import { PLATE, project } from './projection.js';
import { DEFAULT, LANDS, REGIONS, score } from './model.js';

const LAND = (() => { const a = new Uint8Array(MW * MH); let i = 0; for (const [, c, n] of MAP.matchAll(/([a-f])(\d+)/g)) { a.fill(c.charCodeAt(0) - 97, i, i += +n); } return a; })();
export const landAt = (x, z) => { const i = Math.floor((x / PLATE.w + .5) * MW), j = Math.floor((z / PLATE.h + .5) * MH); return i < 0 || j < 0 || i >= MW || j >= MH ? 0 : LAND[j * MW + i]; };
const CODE = { can: 2, usa: 3, mex: 4, nld: 5 }, { hypot, exp, max, min, sin, cos, PI } = Math;
export const PLACE = { can: project(-101, 57), usa: project(-98, 39.5), mex: project(-102, 23.5), nld: project(5.4, 52.2), ottawa: project(-75.7, 45.4), washington: project(-77, 38.9), cdmx: project(-99.1, 19.4), brussels: project(4.4, 50.8), monterrey: project(-100.3, 25.7) };
const g2 = (x, z, a, b, s) => exp(-((x - a) ** 2 + (z - b) ** 2) / (2 * s * s));

/* kaart met kansenreliëf: hoe hoger de uitkomst van het model, hoe hoger en warmer het land */
export function relief(p = DEFAULT, k = 1) {
  const peaks = [], inn = p.dir === 'in', amp = t => max(.04, (t - 38) / 42) ** 1.25;
  if (inn) { const t = score(p, p.from).total; peaks.push([...PLACE.nld, 22 * amp(t) * k, amp(t), 4.4, 9], [...PLACE[p.from], 5, .22, 13, CODE[p.from]]); }
  else for (const c of LANDS) { const t = score(p, c).total, a = amp(t); for (const [lo, la, w] of REGIONS[c][p.sector]) peaks.push([...project(lo, la), 22 * a * w * k, a * (.45 + .55 * w), c === 'mex' ? 4.6 : 6.4, CODE[c]]); }
  return (x, z, _, o) => {
    const c = landAt(x, z); if (!c) { o[0] = .5; o[2] = 0; o[3] = 1; if (inn) { const [a, b, H, W, s] = peaks[0], e = exp(-((x - a) ** 2 + (z - b) ** 2) / (2 * s * s)); if (e > .12) { o[0] += H * e; o[1] = W * e ** .8; o[2] = min(1, e * 1.6); o[3] = 0; } } return; }
    let h = c > 1 ? 2.6 : 1.7, w = c === 5 ? .3 : 0;
    for (const [a, b, H, W, s, own] of peaks) { if (own !== 9 && own !== c) continue; const q = (x - a) ** 2 + (z - b) ** 2; if (q > s * s * 12) continue; const e = exp(-q / (2 * s * s)); h += H * e; w = max(w, W * e ** .8); }
    if (c === 5 && !inn) h += 3; o[0] = h; o[1] = min(1, w); o[2] = 1;
  };
}
/* rustige kaart, met warmte in één land */
export const plain = (hot = null, lift = 0) => (x, z, _, o) => { const c = landAt(x, z); if (!c) { o[0] = .5; o[3] = 1; return; } const on = [].concat(hot).some(k => CODE[k] === c); o[0] = (c > 1 ? 2.8 : 1.7) + (on ? lift : 0); o[1] = on ? .42 : 0; o[2] = 1; };

/* drie torens op gelijke voet; val = 0..1 per land */
export const TOWERS = [-44, 0, 44];
export const towers = (val, heat = val) => (x, z, _, o) => {
  o[0] = .4; o[2] = .12;
  TOWERS.forEach((a, i) => { const r = hypot(x - a, z); if (r < 13) { o[0] = 1.5 + 44 * val[i]; o[1] = heat[i] * .85; o[2] = 1; } else if (r < 16) { o[0] = 1.8; o[2] = 1; } });
};
/* zes aannames onder een besluit; off = de aanname die verandert */
export const PILLARS = [0, 1, 2, 3, 4, 5].map(i => [(i % 3 - 1) * 34 + (i > 2 ? 9 : -9), i > 2 ? 17 : -13]);
export const pillars = off => (x, z, _, o) => {
  o[0] = .5; o[2] = .1; o[3] = .5;
  PILLARS.forEach(([a, b], i) => { const r = hypot(x - a, z - b); if (r < 8) { const c = i === off; o[0] = c ? 21 : 11 - r * .12; o[1] = c ? 1 : 0; o[2] = 1; } });
};
/* brug over de oceaan */
const route = (() => { const A = PLACE.nld, B = PLACE.monterrey; return Array.from({ length: 161 }, (_, i) => { const u = i / 160; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - sin(u * PI) * 17, u]; }); })();
export function bridge(x, z, k, o) {
  const c = landAt(x, z); o[0] = c ? c > 1 ? 2.8 : 1.7 : .5; o[2] = c ? 1 : 0; o[3] = c ? 0 : 1; if (c === 4 || c === 5) o[1] = .4;
  let q = 1e9, u = 0; for (const r of route) { const d = (x - r[0]) ** 2 + (z - r[1]) ** 2; if (d < q) { q = d; u = r[2]; } }
  if (q < 30) { const w = exp(-(max(0, q ** .5 - 1.3) ** 2) / 1.6); o[0] = max(o[0], (4 + 17 * sin(u * PI)) * w); o[1] = max(o[1], .5 * w); o[2] = max(o[2], w); o[3] *= 1 - w; }
}
export const bridgeFlow = f => { const L = []; for (let k = 0; k < f.N; k++) { const x = f.cell[k * 2], z = f.cell[k * 2 + 1]; let q = 1e9, u = 0; for (const r of route) { const d = (x - r[0]) ** 2 + (z - r[1]) ** 2; if (d < q) { q = d; u = r[2]; } } if (q < 9) L.push([k, u, exp(-q / 4)]); } return L; };
/* jouw organisatie in het midden, de wereld in ringen eromheen */
export const lens = (x, z, _, o) => { const r = hypot(x, z * 1.05), w = .5 + .5 * cos(r * .34); o[0] = r < 6 ? 19 - r * .5 : 1 + 10 * w * exp(-r / 46) + r * .03; o[1] = r < 6 ? 1 : .34 * w * exp(-r / 24); o[2] = min(1, .25 + w); };
/* drie treden: zelf doen, samen volgen, met advies */
export const steps = (x, z, _, o) => { const i = x < -24 ? 0 : x < 22 ? 1 : 2, on = Math.abs(z) < 26 && Math.abs(x) < 68; o[0] = on ? [5, 13, 24][i] : .4; o[1] = on ? [.12, .4, .9][i] * (.6 + .4 * exp(-((z + 26) ** 2) / 300)) : 0; o[2] = on ? 1 : .1; };
/* een teken of woord, uitgesneden met het eigen lettertype */
const glyphs = {};
export function glyph(text, size = 150, H = 13) {
  const key = text + size; let d = glyphs[key];
  if (!d) { const c = document.createElement('canvas'); c.width = PLATE.w * 2; c.height = PLATE.h * 2; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${size * 2}px Geologica, sans-serif`; const m = g.measureText(text); g.fillText(text, c.width / 2, c.height / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); d = g.getImageData(0, 0, c.width, c.height).data; if (document.fonts.check('700 20px Geologica')) glyphs[key] = d; }
  return (x, z, _, o) => { const i = Math.floor((x + PLATE.w / 2) * 2), j = Math.floor((z + PLATE.h / 2) * 2), a = d[(j * PLATE.w * 2 + i) * 4 + 3] / 255; o[0] = .5 + H * a; o[1] = a * (.5 + .5 * (z / 60 * .5 + .5)); o[2] = a > .4 ? 1 : .1; o[3] = 1 - a; };
}

/* licht: dag en nacht. warm en hot vormen samen de kansschaal */
const c = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const LOOK = {
  day: { bg: c('#dfe4e8'), sea: c('#9fabb8'), land: c('#fbfbfa'), warm: c('#ffb48c'), hot: c('#ff3b14'), night: 0, fog: [1.15, 2.3] },
  night: { bg: c('#0d0f15'), sea: c('#262b38'), land: c('#8d94a6'), warm: c('#ff8a4a'), hot: c('#ff3b14'), night: 1, fog: [1.05, 2.1] }
};
/* camera per scène: [begin, eind bij doorscrollen]; tall = staand scherm */
export const SCENES = {
  hero: { form: p => relief(p), look: 'day', cam: [{ t: [-46, 2, 4], d: 212, az: -8, el: 21, ox: .44, oy: -.5 }, { t: [-50, 2, 6], d: 195, az: 2, el: 30, ox: .46, oy: -.3 }], tall: [{ t: [-56, 6, 4], d: 295, az: -14, el: 28, oy: -.31 }, { t: [-56, 6, 4], d: 285, az: -2, el: 36, oy: -.16 }],
    inn: [{ t: [72, 4, -30], d: 172, az: -26, el: 20, ox: .4, oy: -.46 }, { t: [78, 4, -34], d: 156, az: -18, el: 28, ox: .44, oy: -.24 }], innTall: [{ t: [82, 4, -38], d: 300, az: -24, el: 27, oy: -.36 }, { t: [82, 4, -38], d: 280, az: -16, el: 34, oy: -.2 }] },
  relief: { form: p => relief(p, 1.25), look: 'day', cam: [{ t: [-56, 4, 6], d: 208, az: -8, el: 34, ox: .48, oy: -.06 }, { t: [-56, 4, 6], d: 200, az: 12, el: 37, ox: .48, oy: -.06 }], tall: [{ t: [-40, 2, 4], d: 375, az: -10, el: 42, oy: .5 }, { t: [-40, 2, 4], d: 365, az: 8, el: 44, oy: .5 }], inn: [{ t: [80, 4, -34], d: 150, az: -22, el: 30, ox: .46, oy: -.04 }], innTall: [{ t: [84, 6, -40], d: 260, az: -20, el: 36, oy: .4 }] },
  politics: { form: p => plain(p.hot || ['usa'], 1.6), look: 'night', cam: [{ t: [-34, 2, 6], d: 200, az: 6, el: 36, ox: -.32 }, { t: [-34, 2, 6], d: 188, az: 22, el: 38, ox: -.32 }], tall: [{ t: [-40, 2, 4], d: 375, az: 6, el: 44, oy: .52 }, { t: [-40, 2, 4], d: 370, az: 18, el: 46, oy: .52 }] },
  night: { form: p => plain(p.hot, 1.6), look: 'night', cam: [{ t: [-20, 2, 4], d: 215, az: -10, el: 24, ox: .36, oy: -.4 }, { t: [-24, 2, 4], d: 195, az: 4, el: 32, ox: .34, oy: -.2 }], tall: [{ t: [-30, 2, 4], d: 385, az: 0, el: 42, oy: .5 }, { t: [-30, 2, 4], d: 380, az: 12, el: 44, oy: .5 }] },
  compare: { form: p => towers(p.val || [.13, 1, .33], p.heat), look: 'day', cam: [{ t: [0, 14, 0], d: 246, az: -24, el: 22, ox: .36, oy: -.12 }, { t: [0, 14, 0], d: 236, az: 10, el: 26, ox: .36, oy: -.12 }], tall: [{ t: [0, 14, 0], d: 440, az: -20, el: 26, oy: .36 }, { t: [0, 14, 0], d: 430, az: 8, el: 30, oy: .36 }] },
  watch: { form: p => pillars(p.off ?? 1), look: 'night', cam: [{ t: [0, 4, 2], d: 168, az: 24, el: 34, ox: -.42, oy: -.06 }, { t: [0, 4, 2], d: 160, az: 2, el: 40, ox: -.42, oy: -.06 }], tall: [{ t: [0, 4, 2], d: 330, az: 16, el: 40, oy: .5 }, { t: [0, 4, 2], d: 320, az: 0, el: 44, oy: .5 }] },
  bridge: { form: () => bridge, look: 'day', flow: 1, cam: [{ t: [-2, 6, -4], d: 222, az: 12, el: 17, ox: .02, oy: -.5 }, { t: [-6, 6, 0], d: 212, az: -4, el: 22, ox: .02, oy: -.46 }], tall: [{ t: [-6, 4, 0], d: 430, az: 14, el: 30, oy: .46 }, { t: [-6, 4, 0], d: 420, az: 0, el: 34, oy: .46 }] },
  ask: { form: () => glyph('?', 118), look: 'night', cam: [{ t: [0, 2, 0], d: 215, az: -16, el: 52, ox: .46 }, { t: [0, 2, 0], d: 205, az: 4, el: 58, ox: .46 }], tall: [{ t: [0, 2, 0], d: 400, az: -14, el: 52, oy: .46 }, { t: [0, 2, 0], d: 390, az: 6, el: 58, oy: .46 }] },
  lens: { form: () => lens, look: 'day', cam: [{ t: [0, 2, 0], d: 150, az: -20, el: 27, ox: .46, oy: -.16 }, { t: [0, 2, 0], d: 135, az: 6, el: 35, ox: .46 }], tall: [{ t: [0, 2, 0], d: 250, az: -20, el: 36, oy: .5 }, { t: [0, 2, 0], d: 240, az: 0, el: 42, oy: .5 }] },
  steps: { form: () => steps, look: 'day', cam: [{ t: [0, 8, 0], d: 215, az: -30, el: 24, ox: .3, oy: -.34 }, { t: [0, 8, 0], d: 200, az: -10, el: 30, ox: .3, oy: -.2 }], tall: [{ t: [0, 8, 0], d: 440, az: -28, el: 30, oy: .42 }, { t: [0, 8, 0], d: 430, az: -14, el: 34, oy: .42 }] },
  mexico: { form: p => relief({ ...p, dir: 'out' }, 1.1), look: 'day', cam: [{ t: [0, 5, 0], d: 125, az: 14, el: 27, ox: .4, oy: -.08 }, { t: [0, 5, 0], d: 118, az: 34, el: 31, ox: .4, oy: -.08 }], tall: [{ t: [0, 4, 0], d: 240, az: 12, el: 34, oy: .4 }, { t: [0, 4, 0], d: 232, az: 28, el: 36, oy: .4 }] },
  pair: { form: p => plain(['mex', 'nld'], 5), look: 'day', cam: [{ t: [4, 2, 2], d: 236, az: -8, el: 21, ox: .02, oy: -.46 }, { t: [4, 2, 2], d: 226, az: 8, el: 27, ox: .02, oy: -.36 }], tall: [{ t: [0, 2, 4], d: 430, az: -8, el: 36, oy: .44 }, { t: [0, 2, 4], d: 420, az: 6, el: 40, oy: .44 }] },
  lost: { form: () => glyph('404', 92), look: 'night', cam: [{ t: [0, 2, 0], d: 262, az: -14, el: 48, ox: .2, oy: -.2 }], tall: [{ t: [0, 2, 0], d: 520, az: -10, el: 50, oy: .4 }] }
};
/* op regioniveau kijkt de camera naar het gekozen land */
export const FOCUS = { can: project(-84, 47), usa: project(-104, 36), mex: project(-101, 24) };
