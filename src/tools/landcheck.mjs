/* Controleert dat alles wat op de kaart staat ook echt op het land staat: geen veld, haven, berg of boom over de kustlijn.
   Gebruik: node src/tools/landcheck.mjs (zit in npm test) */
import { build } from 'esbuild'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { pathToFileURL } from 'node:url';
const root = new URL('../../', import.meta.url).pathname, dir = mkdtempSync(tmpdir() + '/buuren-land-'), file = dir + '/land.mjs';
await build({ stdin: { contents: `export * from './src/world/land.js'; export { unpack } from './src/world/pack.js'; export * as T from 'three';`, resolveDir: root }, bundle: true, format: 'esm', outfile: file, logLevel: 'error' });
const { T, GEO, unpack, makeLands } = await import(pathToFileURL(file)); rmSync(dir, { recursive: true });
const none = { tex: new T.Texture(), box: [0, 0, 1, 1] }, lands = makeLands({ na: none, sa: none, ow: none, nl: none }, false), L = Object.fromEntries(Object.entries(GEO.land).map(([k, v]) => [k, unpack(v)]));
const inside = (polys, x, z) => { let c = false; for (const p of polys) for (const r of p) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
/* een gekozen sector staat 1,38 keer zo groot op de kaart, dus ook dan moet hij passen */
for (const c of ['can', 'usa', 'mex']) for (const m of Object.values(lands.countries[c].marks)) m.g.scale.setScalar(m.base * 1.38);
lands.group.updateMatrixWorld(true);
let fails = 0; const v = new T.Vector3(), M = new T.Matrix4();
for (const [name, key, more, top] of [['Nederland', 'nld', ['nei'], 1.1], ['Canada', 'can', [], 1.1], ['Verenigde Staten', 'usa', [], 1.1], ['Mexico', 'mex', [], 1.1], ['Nederland op de wereldkaart', 'hol', [], 1.15], ['Zuid-Amerika', 'sam', ['cam'], .8], ['Europa en Afrika', 'old', ['hol'], .8]]) {
  const polys = [key, ...more].flatMap(k => L[k]), g = lands.countries[key].g, bad = []; let n = 0;
  g.traverse(m => {
    if (!m.isMesh || m === g.children[0] || m.userData.sea) return; const p = m.geometry.attributes.position;
    for (let q = 0; q < (m.isInstancedMesh ? m.count : 1); q++) {
      M.copy(m.matrixWorld); if (m.isInstancedMesh) { const own = new T.Matrix4(); m.getMatrixAt(q, own); M.multiply(own); }
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); if (Math.abs(v.y - top) > .35) continue; n++; if (!inside(polys, v.x, v.z)) bad.push([+v.x.toFixed(1), +v.z.toFixed(1)]); }
    }
  });
  const ok = n > 20 && bad.length < (key === 'sam' || key === 'old' ? n * .002 : 1); if (!ok) fails++; console.log(ok ? '  goed ' : '  FOUT ', `alles staat op het land: ${name}`, ok ? '' : `${bad.length} van ${n} punten: ${JSON.stringify(bad.slice(0, 5))}`);
}
process.exit(fails ? 1 : 0);
