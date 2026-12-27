/* Oppervlaktegetrouwe azimutale projectie met het midden boven de Atlantische Oceaan: Noord-Amerika links, Europa rechts.
   Eenheden zijn pinnen: één pin is ongeveer 45 km. */
const R = 6371 / 45, C = [-48, 43], rad = Math.PI / 180;
export const PLATE = { w: 240, h: 140 };
const s0 = Math.sin(C[1] * rad), c0 = Math.cos(C[1] * rad), OX = 24, OY = 2;
export function project(lon, lat) {
  const l = (lon - C[0]) * rad, s = Math.sin(lat * rad), c = Math.cos(lat * rad), k = Math.sqrt(2 / (1 + s0 * s + c0 * c * Math.cos(l)));
  return [R * k * c * Math.sin(l) + OX, -R * k * (c0 * s - s0 * c * Math.cos(l)) + OY];
}
export function unproject(x, z) {
  x = (x - OX) / R; const y = -(z - OY) / R, r = Math.hypot(x, y) || 1e-9, c = 2 * Math.asin(Math.min(1, r / 2)), sc = Math.sin(c), cc = Math.cos(c);
  let lon = C[0] + Math.atan2(x * sc, r * c0 * cc - y * s0 * sc) / rad;
  if (lon < -180) lon += 360; if (lon > 180) lon -= 360;
  return [lon, Math.asin(cc * s0 + y * sc * c0 / r) / rad];
}
