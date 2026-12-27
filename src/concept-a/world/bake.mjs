/* Maakt de lichtkaart public/concept-a/assets/licht.webp. Gebruik: npm run a:bake (vereist gcc en python3 met Pillow en numpy). */
import { writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { BOXES, ZONES, charts, C, DOORS, DOOR_W, DOOR_H, OPEN, MONO, MONO_Z } from './scene.mjs';
const here = new URL('.', import.meta.url).pathname, tmp = mkdtempSync(tmpdir() + '/licht-');
/* bewegende delen doen mee in een vaste stand */
const extra = [
  ...DOORS.map((x, i) => ({ min: [0, 0, -.35], max: [DOOR_W, DOOR_H, 0], col: C.deur, zone: 0, c: [x - DOOR_W / 2, -1.2], r: OPEN[[1, 2, 0][i]] * Math.PI / 180 })),
  ...MONO.map((x, i) => ({ min: [x - 1.7, 0, MONO_Z - 1.7], max: [x + 1.7, [4, 11, 3][i], MONO_Z + 1.7], col: C.kalk, zone: 2 })),
  { min: [-26, -1, -103], max: [26, 0, -59], col: C.water, zone: 2 }
];
const all = [...BOXES, ...extra], q = charts();
const txt = [ZONES.length, ...ZONES.map(z => [z.sun, z.sunCol, z.top, z.hor].flat().join(' ')), all.length,
  ...all.map(b => [b.min, b.max, b.col, b.zone, b.c || [0, 0], b.r || 0].flat().join(' ')), q.length,
  ...q.map(c => [c.box, c.ax, c.s, c.u, c.v, c.nu, c.nv, c.px, c.py].join(' '))].join('\n');
writeFileSync(tmp + '/in.txt', txt);
execFileSync('gcc', ['-O3', '-march=native', '-ffast-math', '-fopenmp', here + 'bake.c', '-o', tmp + '/bake', '-lm'], { stdio: 'inherit' });
console.time('licht'); execFileSync(tmp + '/bake', [tmp + '/in.txt', tmp + '/out.raw', process.argv[2] || '400'], { stdio: 'inherit' }); console.timeEnd('licht');
writeFileSync(tmp + '/charts.json', JSON.stringify(q));
execFileSync('python3', [here + 'bake.py', tmp + '/out.raw', tmp + '/charts.json', new URL('../../../public/concept-a/assets/licht.webp', import.meta.url).pathname], { stdio: 'inherit' });
