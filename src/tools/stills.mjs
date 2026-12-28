/* Stilstaande beelden per scène, voor de eerste indruk en voor apparaten zonder 3D: npm run build && npm run stills
   Liggend 2400x1500, staand 1200x2100. */
import { execFile } from 'node:child_process'; import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs'; import { cpus, tmpdir } from 'node:os'; import { promisify } from 'node:util';
const run = promisify(execFile), root = new URL('../../', import.meta.url).pathname, out = root + 'public/assets/sea/still/', tmp = tmpdir() + '/buuren-stills-' + process.pid;
const IDS = [...readFileSync(root + 'src/site/page.mjs', 'utf8').match(/IDS = \[([^\]]+)/)[1].matchAll(/'([\w-]+)'/g)].map(m => m[1]);
mkdirSync(out, { recursive: true }); for (const f of readdirSync(out)) if (!IDS.includes(f.replace(/(-tall)?\.jpg$/, ''))) rmSync(out + f);
const jobs = []; for (const [sfx, w, h, dpr] of [['', 1600, 1000, 1.5], ['-tall', 500, 875, 2.4]]) for (let k = 0; k < IDS.length; k += 4) jobs.push([sfx, w, h, dpr, IDS.slice(k, k + 4).map((id, i) => [k + i, id])]);
const work = async () => { for (let j; j = jobs.shift();) { const [sfx, w, h, dpr, st] = j, dir = `${tmp}${sfx}`; await run('node', [root + 'src/tools/pageshot.mjs', dir, w, h, '/', ...st.map(s => s[0])], { env: { ...process.env, STIL: '1', Q: '68', DPR: String(dpr) } }); for (const [s, id] of st) renameSync(`${dir}/${s}.jpg`, `${out}${id}${sfx}.jpg`); console.log('klaar', sfx || 'liggend', st.map(s => s[1]).join(' ')); } };
await Promise.all(Array.from({ length: Math.min(4, cpus().length) }, work)); for (const s of ['', '-tall']) rmSync(tmp + s, { recursive: true, force: true });
