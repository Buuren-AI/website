/* Kustlijnen compact bewaren: elk punt als verschil met het vorige, in stapjes van q, als leesbare tekens.
   Scheelt ruim de helft van de download ten opzichte van losse getallen. */
const enc = n => { let v = n < 0 ? -2 * n - 1 : 2 * n, s = ''; do { const b = v % 32; v = Math.floor(v / 32); s += String.fromCharCode((v ? b + 32 : b) + 58); } while (v); return s; };
/* polys: [veelhoek][ring][punt] = [x, z] */
export const pack = (polys, q) => ({ q, d: polys.map(rings => rings.map(ring => {
  let px = 0, pz = 0, s = ''; for (const [x, z] of ring) { const a = Math.round(x / q), b = Math.round(z / q); if (s && a === px && b === pz) continue; s += enc(a - px) + enc(b - pz); px = a; pz = b; } return s;
})) });
export const unpack = ({ q, d }) => d.map(rings => rings.map(s => {
  const out = []; let i = 0, x = 0, z = 0; const next = () => { let v = 0, m = 1, c; do { c = s.charCodeAt(i++) - 58; v += c % 32 * m; m *= 32; } while (c >= 32); return v % 2 ? -(v + 1) / 2 : v / 2; };
  while (i < s.length) { x += next(); z += next(); out.push([+(x * q).toFixed(3), +(z * q).toFixed(3)]); } return out;
}));
