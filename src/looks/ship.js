/* Containerschip als puntenwolk. Eenheden in meters; x = lengte (boeg op +x), y = hoogte, z = breedte. */
(() => {
  const cv = document.querySelector('.cloud canvas'), g = cv.getContext('2d'), call = document.querySelector('.call');
  const P = []; let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  /* soort: 0 water, 1 schip, 2 gevonden */
  const add = (x, y, z, b, k) => P.push(x, y, z, b, k);
  const L = 150, H = 21, half = x => { const t = (x + L) / (2 * L); return 22 * Math.min(1, Math.pow(Math.max(0, (1 - t) / .2), .55)) * Math.min(1, .8 + t * 2); };
  const top = x => H + Math.max(0, (x - 95) / 55) ** 2 * 6;
  for (let i = 0; i < 52000; i++) { const x = -L + R() * 2 * L, v = R(), y = v * top(x), s = R() < .5 ? 1 : -1, rake = (x > 90 ? (x - 90) / 60 : 0) * (1 - v) * 14; add(x - rake, y, s * half(x) * (.86 + .14 * v), .34 + .22 * v + (v > .985 ? .5 : 0), 1); }
  for (let i = 0; i < 6000; i++) { const x = -L + R() * 2 * L; add(x, top(x) + (R() < .3 ? 1.2 : 0), (R() * 2 - 1) * half(x), .35, 1); }
  for (let i = 0; i < 9000; i++) { const x = -L + R() * 2 * L; add(x, top(x), (R() < .5 ? 1 : -1) * half(x), .95, 1); }
  for (let i = 0; i < 4500; i++) add(-L, R() * H, (R() * 2 - 1) * half(-L), .45, 1);
  const box = (x0, x1, y0, y1, z0, z1, n, e, b, k) => {
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, A = [dy * dz, dy * dz, dx * dz, dx * dy, dx * dy], S = A.reduce((a, c) => a + c);
    for (let i = 0; i < n; i++) { let r = R() * S, f = 0; while (r > A[f] && f < 4) r -= A[f++]; const u = R(), v = R();
      if (f < 2) add(f ? x1 : x0, y0 + u * dy, z0 + v * dz, b * .8, k); else if (f === 2) add(x0 + u * dx, y1, z0 + v * dz, b * 1.15, k); else add(x0 + u * dx, y0 + v * dy, f === 3 ? z0 : z1, b, k); }
    const E = [[x0,y0,z0,x1,y0,z0],[x0,y1,z0,x1,y1,z0],[x0,y0,z1,x1,y0,z1],[x0,y1,z1,x1,y1,z1],[x0,y0,z0,x0,y1,z0],[x1,y0,z0,x1,y1,z0],[x0,y0,z1,x0,y1,z1],[x1,y0,z1,x1,y1,z1],[x0,y0,z0,x0,y0,z1],[x1,y0,z0,x1,y0,z1],[x0,y1,z0,x0,y1,z1],[x1,y1,z0,x1,y1,z1]];
    for (const q of E) { const l = Math.hypot(q[3]-q[0], q[4]-q[1], q[5]-q[2]), m = Math.ceil(l * e); for (let i = 0; i < m; i++) { const t = R(); add(q[0]+(q[3]-q[0])*t, q[1]+(q[4]-q[1])*t, q[2]+(q[5]-q[2])*t, Math.min(1.1, b + .3), k); } }
  };
  /* containers: vakken in de lengte, zes blokken in de breedte; brug op x -70, schoorsteen op x -112 */
  let mark = null, bay = 0;
  for (let x = -142; x < 112; x += 14.6, bay++) {
    if ((x > -86 && x < -56) || (x > -124 && x < -104)) continue;
    const w = half(x + 12) * .94, rows = 6, d = 2 * w / rows;
    for (let r = 0; r < rows; r++) { const n = Math.max(2, Math.round((x > 60 ? 4 : 6.4) - R() * 2.4));
      for (let h = 0; h < n; h++) { const hit = bay === 13 && r === rows - 1 && h === n - 1, b = .26 + R() * .4, y = H + 1.5 + h * 3.1;
        box(x, x + 12.6, y, y + 2.9, -w + r * d + .25, -w + (r + 1) * d - .25, hit ? 900 : 100, hit ? 9 : 1.8, hit ? 1 : b, hit ? 2 : 1); if (hit) mark = [x + 6, y + 3, -w + (r + 1) * d]; } }
  }
  box(-80, -66, H, H + 40, -19, 19, 7000, 5, .62, 1); box(-82, -65, H + 40, H + 44, -23, 23, 3000, 8, .95, 1);
  for (let f = 0; f < 9; f++) for (let i = 0; i < 260; i++) { const s = R() < .5; add(s ? -66 : -80 + R() * 14, H + 5 + f * 4, s ? (R() * 2 - 1) * 19 : (R() < .5 ? 19 : -19), 1.05, 1); }
  box(-120, -108, H, H + 34, -8, 8, 3200, 4, .55, 1);
  for (let i = 0; i < 500; i++) { add(-73, H + 44 + R() * 16, 0, .9, 1); add(135, H + 5 + R() * 18, 0, .9, 1); }
  const wave = (x, z, t) => 1.5 * Math.sin(x * .045 + t) + 1.1 * Math.sin(z * .07 - x * .02 + t * 1.3) + .7 * Math.sin((x + z) * .13 + t * 1.7);
  for (let i = 0; i < 190000; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 520, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < L - 4 && Math.abs(z) < half(x) * .84) continue;
    const wake = x < -L + 30 ? Math.exp(-(((Math.abs(z) - 20 - (-L + 30 - x) * .1) / 6) ** 2)) : Math.exp(-(((Math.abs(z) - half(Math.min(x, 148)) - 4 - (150 - x) * .035) / 4) ** 2)) * (x < 152 ? 1 : 0);
    add(x, 0, z, (.6 + .6 * wake) * Math.pow(Math.max(0, 1 - r / 520), .8), 0); }
  const D = new Float32Array(P), N = D.length / 5; let W, Hh, img, buf, zb;
  const size = () => { const q = Math.min(3, devicePixelRatio || 1); W = cv.width = Math.round(cv.clientWidth * q); Hh = cv.height = Math.round(cv.clientHeight * q); img = g.createImageData(W, Hh); buf = new Uint32Array(img.data.buffer); zb = new Float32Array(W * Hh); };
  const mix = (a, b, t) => a + (b - a) * t;
  function draw(time, still) {
    const q = cv.width / cv.clientWidth, wide = cv.clientWidth > 700, yaw = (wide ? .62 : .8) + Math.sin(time * .05) * .14, pit = wide ? .3 : .36, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    const dist = 560, F = (wide ? 1.5 : 1.75) * W * (wide ? 1 : 1.18), ox = W * (wide ? .55 : .47), oy = Hh * (wide ? .62 : .6), sweep = still ? 38 : ((time * 46) % 700) - 250, IX = new Int32Array(N), Z = new Float32Array(N);
    zb.fill(1e9); buf.fill(0); const sp2 = Math.ceil(F / dist * .62);
    const pr = (x, y, z) => { const a = x * cy - z * sy, b = x * sy + z * cy, yy = y - 22, u = yy * cp + b * sp * -1, d = dist - (b * cp + yy * sp); return [ox + a * F / d, oy - u * F / d, d]; };
    for (let i = 0, j = 0; i < N; i++, j += 5) { const k = D[j + 4], x = D[j], z = D[j + 2], y = k ? D[j + 1] : wave(x, z, time * .7), a = x * cy - z * sy, b = x * sy + z * cy, yy = y - 22, u = yy * cp - b * sp, d = dist - (b * cp + yy * sp); if (d < 60) { IX[i] = -1; continue; }
      const px = ox + a * F / d | 0, py = oy - u * F / d | 0; if (px < 4 || py < 4 || px >= W - 4 || py >= Hh - 4) { IX[i] = -1; continue; } IX[i] = py * W + px; Z[i] = d;
      if (k) for (let m = -sp2; m <= sp2; m++) for (let n = -sp2; n <= sp2; n++) { const o = (py + m) * W + px + n; if (o >= 0 && o < zb.length && d < zb[o]) zb[o] = d; } }
    for (let i = 0, j = 0; i < N; i++, j += 5) { const o = IX[i]; if (o < 0) continue; const k = D[j + 4]; if (Z[i] > zb[o] + (k === 2 ? 5 : 2.4)) continue;
      let b = D[j + 3] * (k ? 1.12 : 1.05) * Math.min(1.25, Math.pow(dist / Z[i], 1.6)); const s = Math.abs(D[j] - sweep); if (s < 16) b += (1 - s / 16) * (k ? .75 : .28); b = Math.min(1.15, b);
      const e = Math.min(1, Math.min(o % W, W - o % W) / (W * .1)) * Math.min(1, (Hh - (o / W | 0)) / (Hh * .2)); b *= k ? 1 : e;
      let r, gg, bb; if (k === 2) { r = 250; gg = 200; bb = 112; b = 1; } else { const t = Math.min(1, b); r = mix(70, 232, t * t); gg = mix(98, 244, t); bb = mix(128, 252, t); }
      const c = (Math.min(255, 255 * Math.min(1, b)) << 24 | bb << 16 | gg << 8 | r) >>> 0; buf[o] = c; if (q > 1.5 && (b > .45 || k === 2)) { buf[o + 1] = c; if (k === 2 || b > .8) { buf[o + W] = c; buf[o + W + 1] = c; } } }
    g.putImageData(img, 0, 0);
    if (mark) { const m = pr(...mark), h = (wide ? 150 : 118) * q; g.strokeStyle = g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-accent'); g.lineWidth = q; g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(m[0], m[1] - h); g.stroke(); g.beginPath(); g.arc(m[0], m[1], 2.5 * q, 0, 7); g.fill();
      call.hidden = false; call.style.transform = `translate(${m[0] / q - .5}px, ${(m[1] - h) / q}px)`; call.style.left = call.style.top = 0; }
  }
  size(); addEventListener('resize', () => { size(); draw(8, true); });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; draw(8, true); document.documentElement.dataset.ready = 1;
  if (!calm) { let on = true, t = 8, last = 0; new IntersectionObserver(e => on = e[0].isIntersecting).observe(cv); requestAnimationFrame(function f(n) { if (on && n - last > 40) { t += last ? Math.min(.1, (n - last) / 1000) : 0; last = n; draw(t); } requestAnimationFrame(f); }); }
})();
