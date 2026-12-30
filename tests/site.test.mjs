// Controleert de gebouwde site in een echte browser. Eerst: npm run build
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { launch } from '../scripts/browser.mjs';
import { serve } from '../scripts/serve.mjs';
import { ROUTES, LOCALES, NOINDEX } from '../src/i18n/index.js';
import nl from '../src/i18n/nl.js';
import en from '../src/i18n/en.js';
import { scenarios } from '../src/data/scenarios.js';

const site = await serve({ port: 0 });
const browser = await launch();
const axe = await readFile(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const urls = Object.entries(ROUTES).flatMap(([page, r]) => Object.entries(r).map(([lang, path]) => ({ page, lang, path })));
let failed = 0;
const test = async (name, fn) => { try { await fn(); console.log('ok   ', name); } catch (e) { failed++; console.log('FOUT ', name, '\n      ', e.message.split('\n').slice(0, 12).join('\n       ')); } };
const open = async (path, { width = 1280, height = 900, ...o } = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height }, bypassCSP: true, ...o });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  await page.goto(site.url + path);
  return page;
};
const shape = (x) => (Array.isArray(x) ? x.map(shape) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, shape(v)])) : typeof x);

await test('Nederlands en Engels hebben precies dezelfde teksten', () => {
  assert.deepEqual(shape(nl), shape(en));
  for (const [k, s] of Object.entries(scenarios)) {
    assert.deepEqual(shape(s.nl), shape(s.en), k);
    assert.deepEqual(s.nl.tasks.map((x) => [x.lane, x.owner]), s.en.tasks.map((x) => [x.lane, x.owner]), k);
    assert.equal(s.nl.improve.task + '-' + s.nl.improve.to, s.en.improve.task + '-' + s.en.improve.to);
  }
});

await test('geen interne informatie of externe bestanden in de pagina’s', async () => {
  const files = (await readdir('dist', { recursive: true })).filter((f) => /\.(html|js|css)$/.test(f));
  const bad = /€\s?\d|osborne|investeerder|investor|kosmoy|casebase|gosign|vdf ai|copilot|rekenprijs|\u2014/i;
  for (const f of files) {
    const txt = await readFile(`dist/${f}`, 'utf8');
    if (!f.endsWith('.js')) assert.equal(txt.match(bad)?.[0], undefined, f);
    assert.doesNotMatch(txt, /(src|href)="https?:\/\/[^"]+\.(js|css|woff2)/, f);
  }
});

const seen = { title: new Map(), desc: new Map() };
await test('alle links, ankers, titels en taalverwijzingen kloppen', async () => {
  const page = await open('/');
  const ids = new Map(), links = [];
  for (const u of urls) {
    await page.goto(site.url + u.path);
    const d = await page.evaluate(() => ({ h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang, title: document.title, desc: document.querySelector('meta[name=description]')?.content, canon: document.querySelector('link[rel=canonical]')?.href, alts: [...document.querySelectorAll('link[rel=alternate]')].map((x) => [x.hreflang, new URL(x.href).pathname]), ids: [...document.querySelectorAll('[id]')].map((x) => x.id), links: [...document.querySelectorAll('a[href]')].map((a) => a.href), other: document.querySelector('.lang a:not([aria-current])').pathname }));
    ids.set(u.path, d.ids);
    links.push(...d.links.filter((l) => l.startsWith(site.url)).map((l) => [u.path, l.slice(site.url.length)]));
    assert.equal(d.h1, 1, `h1 op ${u.path}`);
    assert.equal(d.lang, u.lang);
    assert.equal(new Set(d.ids).size, d.ids.length, `dubbele id op ${u.path}`);
    if (NOINDEX.includes(u.page)) continue;
    assert.equal(d.other, ROUTES[u.page][u.lang === 'nl' ? 'en' : 'nl'], `taalwissel op ${u.path}`);
    assert.equal(d.canon, 'https://buuren.ai' + u.path);
    assert.deepEqual(d.alts, [...Object.entries(ROUTES[u.page]), ['x-default', ROUTES[u.page].en]]);
    assert.ok(d.title.length <= 72, `titel te lang (${d.title.length}): ${d.title}`);
    assert.ok(d.desc.length >= 90 && d.desc.length <= 165, `omschrijving ${d.desc.length}: ${u.path}`);
    for (const k of ['title', 'desc']) { assert.ok(!seen[k].has(d[k]), `dubbel: ${d[k]}`); seen[k].set(d[k], 1); }
  }
  for (const [from, l] of links) {
    const [p, hash] = l.split('#');
    assert.ok(ids.has(p), `dode link ${l} op ${from}`);
    if (hash) assert.ok(ids.get(p).includes(hash), `dood anker ${l} op ${from}`);
  }
  assert.equal((await page.goto(site.url + '/bestaat-niet')).status(), 404);
});

await test('geen pagina schuift opzij, van 320 tot 1920 breed', async () => {
  await Promise.all([320, 375, 768, 900, 1100, 1280, 1920].map(async (width) => {
    const page = await open('/', { width });
    for (const u of urls) {
      await page.goto(site.url + u.path);
      const wide = await page.evaluate(() => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll('main *, header *, footer *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1 && !e.closest('.honey,thead,svg'); }).slice(0, 3).map((e) => e.className || e.tagName); });
      assert.deepEqual(wide, [], `${u.path} op ${width}`);
      const cut = await page.evaluate(() => [...document.querySelectorAll('.node')].filter((n) => n.scrollHeight > n.clientHeight + 1 || n.scrollWidth > n.clientWidth + 1).map((n) => n.textContent));
      assert.deepEqual(cut, [], `afgekapte taak op ${u.path}, ${width}`);
    }
    await page.context().close();
  }));
});

await test('toegankelijkheid (axe, WCAG 2.2 AA) op alle pagina’s', async () => {
  const run = async (list, width) => {
    const page = await open('/', { width, reducedMotion: 'reduce' });
    for (const u of list) {
      await page.goto(site.url + u.path);
      await page.evaluate(axe);
      const r = await page.evaluate(() => window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
      assert.deepEqual(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`), [], `${u.path} op ${width}`);
    }
  };
  await Promise.all([run(urls, 1280), run(urls, 390)]);
});

await test('demo: alle situaties, beide talen, van begin tot eind', async () => {
  await Promise.all(Object.entries({ solo: 'solo', team: 'team', org: 'org' }).flatMap(([k]) => ['nl', 'en'].flatMap((lang) => [1280, 390].map(async (width) => {
    const page = await open(ROUTES[k][lang], { width, reducedMotion: 'reduce' });
    const s = scenarios[k][lang], c = LOCALES[lang].copy, d = page.locator('[data-demo]');
    const at = (i) => d.locator('li[data-lane]').nth(i).getAttribute('data-lane');
    await d.locator('[data-act=split]').click();
    for (let i = 0; i < 7; i++) assert.equal(await at(i), ['human', 'together', 'ai'][s.tasks[i].lane]);
    for (let i = 0; i < 7; i++) {
      await d.locator(`[data-task="${i}"]`).click();
      for (const [l, key] of ['human', 'together', 'ai'].entries()) { await d.locator(`[data-move="${l}"]`).click(); assert.ok((await d.locator('.inspector').textContent()).includes(s.tasks[i][key]), `${k} ${i} ${key}`); assert.equal(await at(i), key); }
    }
    await d.locator('[data-act=reset]').click();
    await page.evaluate(axe);
    const v = await page.evaluate(() => window.axe.run('[data-demo]')); assert.deepEqual(v.violations.map((x) => x.id), []);
    await d.locator('[data-act=run]').click();
    for (const t of s.tasks) if (t.lane !== 2) await d.locator('[data-act=next]').click();
    await d.locator('[data-act=improve]').click();
    await d.locator('[data-act=yes]').click();
    assert.equal(await at(s.improve.task), ['human', 'together', 'ai'][s.improve.to]);
    assert.ok((await d.locator('.sum').textContent()).includes(c.demo.want));
    await d.locator('[data-act=again]').click();
    await d.locator('.seg label').nth(1).click();
    assert.equal(await d.locator('[data-title]').textContent(), scenarios.team[lang].title);
    assert.deepEqual(page.errors, []);
    await page.context().close();
  }))));
});

for (const lang of ['nl', 'en']) await test(`wachtlijst (${lang}): fouten, mislukken en echt opslaan`, async () => {
  const f = LOCALES[lang].copy.form, page = await open(ROUTES.waitlist[lang], { bypassCSP: false });
  const submit = page.locator('.waitlist button[type=submit]'), err = (k) => page.locator(`#e-${k}`).textContent();
  await submit.click();
  assert.deepEqual([await err('name'), await err('email'), await err('type'), await err('consent')], [f.err.name, f.err.email, f.err.type, f.err.consent]);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'f-name');
  await page.fill('#f-name', 'Test & Co <b>'); await page.fill('#f-email', 'geen-adres');
  assert.equal(await err('name'), ''); assert.equal(await err('email'), f.err.emailBad);
  await page.fill('#f-email', 'test@example.com'); await page.click('label[for=t-team]'); await page.check('#f-consent'); await page.fill('#f-msg', 'Minder typwerk');
  site.state.forms = false; site.state.received.length = 0;
  await submit.click(); await page.locator('[data-send]:not(:empty)').waitFor();
  assert.equal(await page.locator('[data-send]').textContent(), f.err.send);
  assert.equal(await page.locator('[data-done]').isVisible(), false);
  assert.equal(await page.inputValue('#f-email'), 'test@example.com');
  await page.context().setOffline(true); await submit.click();
  await page.waitForFunction((t) => document.querySelector('[data-send]').textContent === t, f.err.offline);
  await page.context().setOffline(false); site.state.forms = true;
  await submit.click(); await page.locator('[data-done]').waitFor();
  assert.equal(await page.locator('[data-done] h3').textContent(), f.okH.replace('{name}', 'Test & Co <b>'));
  assert.deepEqual(site.state.received, [{ 'form-name': 'wachtlijst', taal: lang, website: '', naam: 'Test & Co <b>', email: 'test@example.com', type: 'team', verbeteren: 'Minder typwerk', toestemming: 'ja' }]);
  assert.deepEqual(page.errors, []);
  await page.context().close();
});

await test('formulier staat klaar voor Netlify en werkt zonder JavaScript', async () => {
  const html = await readFile('dist/wachtlijst/index.html', 'utf8');
  assert.match(html, /<form[^>]+name="wachtlijst"[^>]+method="POST"[^>]+action="\/bedankt\/"[^>]+data-netlify="true"/);
  const page = await open('/wachtlijst/', { javaScriptEnabled: false });
  await page.fill('#f-name', 'Zonder'); await page.fill('#f-email', 'z@example.com'); await page.click('label[for=t-solo]'); await page.check('#f-consent');
  await page.click('.waitlist button[type=submit]');
  assert.equal(await page.locator('h1').textContent(), nl.thanks.h1);
});

await test('mobiel menu en taalwissel met anker', async () => {
  const page = await open('/#demo', { width: 390 });
  await page.click('.menu summary'); assert.ok(await page.locator('.menu nav').isVisible());
  await page.keyboard.press('Escape'); assert.ok(!(await page.locator('.menu nav').isVisible()));
  await page.click('.lang a[lang=en]'); await page.waitForURL('**/en/#demo');
});

await browser.close(); site.close();
console.log(failed ? `\n${failed} test(s) mislukt` : '\nAlles goed');
process.exit(failed ? 1 : 0);
