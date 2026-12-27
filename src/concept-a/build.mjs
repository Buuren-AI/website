/* Bouwt concept A naar public/concept-a/. Gebruik: npm run a:build */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, rmSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { page, url } from './pages.mjs';
import { LANGS, PAGES } from './copy.mjs';
const here = new URL('.', import.meta.url).pathname, root = here + '../../', pub = root + 'public/', out = pub + 'concept-a/assets/';
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (/\.(js|css|LEGAL\.txt)$/.test(f)) rmSync(out + f);
const r = await build({ entryPoints: { site: here + 'site.js', stijl: here + 'style.css' }, outdir: out, entryNames: 'site', bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', external: ['/concept-a/*'], chunkNames: 'huis-[hash]', legalComments: 'linked', metafile: true });
/* het logo als los symbool, zodat het de kleur van zijn omgeving krijgt */
const logo = readFileSync(pub + 'assets/logo.svg', 'utf8').replace(/fill="#1b2a49"/g, 'fill="currentColor"');
writeFileSync(out + 'logo.svg', logo.replace('</defs>', '</defs><g id="b">').replace('</svg>', '</g></svg>'));
/* de privacyverklaring is dezelfde als op de bestaande site */
const privacy = ['privacy.html', 'en/privacy.html', 'es/privacy.html'].map((f, i) => readFileSync(pub + f, 'utf8').match(/<main[^>]*>([\s\S]*?)<\/main>/)[1].replace(/href="\/(en\/|es\/)?"/g, `href="${LANGS[i].root}"`));
const v = createHash('md5').update(readFileSync(out + 'site.js')).update(readFileSync(out + 'site.css')).digest('hex').slice(0, 8);
let n = 0; LANGS.forEach((_, L) => { for (const k of Object.keys(PAGES)) { const d = pub + url(k, L).slice(1); mkdirSync(d, { recursive: true }); writeFileSync(d + 'index.html', page(k, L, v, { privacy })); n++; } });
console.log(n, 'pagina’s'); for (const [f, o] of Object.entries(r.metafile.outputs)) console.log(f, Math.round(o.bytes / 1024) + ' KB');
