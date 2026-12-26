/* Stilstaande beelden per scène, voor de eerste indruk en voor apparaten zonder 3D: npm run build && npm run stills
   Liggend 2400x1500, staand 1200x2100. */
import { execFile } from 'node:child_process'; import { mkdirSync, renameSync, rmSync } from 'node:fs'; import { cpus, tmpdir } from 'node:os'; import { promisify } from 'node:util';
const run = promisify(execFile), root = new URL('../../', import.meta.url).pathname, out = root + 'public/assets/sea/still/', tmp = tmpdir() + '/buuren-stills-' + process.pid;
const IDS = ['start', 'vertrek', 'mist', 'antwoord', 'koers', 'loods', 'landen', 'demo', 'samen', 'aanbod', 'aan-boord'], steps = [...IDS.map((id, i) => [String(i), id]), ['6:can', 'can'], ['6:usa', 'usa'], ['6:mex', 'mex']];
mkdirSync(out, { recursive: true });
const jobs = []; for (const [sfx, w, h, dpr] of [['', 1600, 1000, 1.5], ['-tall', 500, 875, 2.4]]) for (let k = 0; k < steps.length; k += 5) jobs.push([sfx, w, h, dpr, steps.slice(k, k + 5)]);
const work = async () => { for (let j; j = jobs.shift();) { const [sfx, w, h, dpr, st] = j, dir = `${tmp}${sfx}`; await run('node', [root + 'src/tools/pageshot.mjs', dir, w, h, '/', ...st.map(s => s[0])], { env: { ...process.env, STIL: '1', Q: '70', DPR: String(dpr) } }); for (const [s, id] of st) renameSync(`${dir}/${s.replace(':', '-')}.jpg`, `${out}${id}${sfx}.jpg`); console.log('klaar', sfx || 'liggend', st.map(s => s[1]).join(' ')); } };
await Promise.all(Array.from({ length: Math.min(4, cpus().length) }, work)); for (const s of ['', '-tall']) rmSync(tmp + s, { recursive: true, force: true });
