/* Controleert alle pagina's in drie talen en de belangrijkste handelingen. Gebruik: npm run build && npm test [deel ...] */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { LANGS, SLUG } from '../content/site.js';
import { DEFAULT, LANDS, SECTORS, score } from '../world/model.js';
import { url } from './pages.mjs';
import { chrome, serve, settle } from './serve.mjs';
const pub = new URL('../../public', import.meta.url).pathname, only = process.argv.slice(2), bad = []; let n = 0;
const ok = (v, what, extra = '') => { n++; if (!v) { bad.push(what); console.log('FOUT', what, extra); } };
const IDS = Object.keys(SLUG), file = (id, L) => readFileSync(pub + url(id, L) + 'index.html', 'utf8');
const s = await serve(), b = await chrome();
async function open(path, o = {}, q = '?step=1&pin=3') {
  const c = await b.newContext({ viewport: { width: 1440, height: 810 }, ...o }), p = await c.newPage(); p.errors = [];
  p.on('pageerror', e => p.errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errors.push(m.text()); });
  await p.goto(s.url + path + q); if (q.includes('step') && !q.includes('3d=0') && !o.noworld) await p.waitForFunction(() => window.S?.world); return p;
}
const over = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth), PHONE = { viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true };
const parts = {
  /* de html zelf */
  html() {
    const titles = new Set();
    for (const id of IDS) {
      const nums = [];
      LANGS.forEach((x, L) => {
        const h = file(id, L), at = `${id} ${x.code}`; ok(h.includes(`<html lang="${x.code}"`), at + ': taal'); ok((h.match(/<h1/g) || []).length === 1, at + ': één h1'); ok(!/undefined|\[object|NaN/.test(h), at + ': lege waarde'); ok(!/—|coming soon|binnenkort beschikbaar|próximamente/i.test(h), at + ': streepje of belofte');
        const t = h.match(/<title>(.*?)</)[1]; ok(!titles.has(t), at + ': eigen titel', t); titles.add(t); const d = h.match(/name="description" content="(.*?)"/)?.[1] || ''; ok(['demo', 'thanks'].includes(id) || d.length > 50 && d.length < 175, at + ': omschrijving', d.length);
        if (!['demo', 'thanks'].includes(id)) { ok((h.match(/hreflang="[a-z-]+" href="https/g) || []).length === 4, at + ': hreflang'); JSON.parse(h.match(/ld\+json">(.*?)<\/script/)[1]); }
        for (const [, l] of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) ok(existsSync(pub + l + (l.endsWith('/') ? 'index.html' : '')), at + ': dode link', l);
        for (const [, l, a] of h.matchAll(/href="(\/[^"#?]*)[^"#]*#([^"]+)"/g)) ok(readFileSync(pub + l + 'index.html', 'utf8').includes(`id="${a}"`), at + ': anker', a);
        const text = h.replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, ' ').match(/(?<=€[\s\u00a0]?)\d[\d.,]*/g) || []; nums.push(text.map(v => v.replace(/[.,]$/, '').replace(',', '.').replace(/\.(?=\d{3}\b)/g, '')).sort().join(' '));
      });
      if (id !== 'markets') /* Spaans schrijft miljarden daar als millones */ ok(nums[0] === nums[1] && nums[1] === nums[2], id + ': bedragen gelijk in drie talen', nums.join(' | '));
    }
    const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(d + '/' + e.name) : [d + '/' + e.name]);
    for (const f of walk(pub).filter(f => /html|json|js|xml|css$/.test(f))) ok(!/localhost|sessie|claude/i.test(readFileSync(f, 'utf8')), 'interne tekst in ' + f);
    for (const c of LANDS) for (const sector of SECTORS) for (const dir of ['in', 'out']) { const r = score({ ...DEFAULT, sector, dir, from: c }, c); ok(r.total >= 0 && r.total <= 100 && r.verdict >= 0 && r.verdict < 4, `rekenmodel ${c} ${sector} ${dir}`); }
  },
  /* elke pagina in de browser */
  ...Object.fromEntries(LANGS.map((x, L) => [x.code, async () => { await Promise.all([{}, PHONE].map(async o => {
    const p = await open(url('home', L), o); for (const id of IDS) { await p.evaluate(u => S.go(u), url(id, L)); await p.waitForFunction(k => document.body.dataset.page === k && !document.documentElement.classList.contains('leave'), id); const w = await over(p); ok(w <= 0, `${id} ${x.code} ${o.isMobile ? 'telefoon' : 'computer'}: te breed`, w);
      const small = await p.evaluate(() => [...document.querySelectorAll('button,.btn,summary,select,.seg label')].filter(e => e.checkVisibility() && e.getBoundingClientRect().height < 35).map(e => e.textContent.trim().slice(0, 30))); ok(!small.length, `${id} ${x.code}: klein raakvlak`, small.join()); }
    ok(!p.errors.length, x.code + ': fouten in de browser', p.errors.join()); await p.context().close(); })); }])),
  /* handelingen op de homepage */
  async home() {
    const p = await open('/'); const read = () => p.$$eval('.win:nth-child(2) .board .nr', a => a.map(x => x.textContent).join()); const a = await read(); await p.selectOption('[data-tune] [name=sector]', 'agri'); ok(await read() !== a, 'home: sector verandert de uitkomst'); await p.check('[data-tune] input[value=in]', { force: true }); ok((await read()).split(',').length === 1, 'home: naar Nederland geeft één uitkomst');
    const m = () => p.textContent('[data-mean]'), m0 = await m(); await p.check('[data-news] [name=org][value="2"]', { force: true }); const m1 = await m(); await p.check('[data-news] [name=item][value="1"]', { force: true }); ok(m0 !== m1 && m1 !== await m(), 'home: nieuws per lezer'); await p.check('[data-cmp] [name=m][value="1"]', { force: true }); ok(!(await p.textContent('[data-cmp] dd')).includes('$'), 'home: andere maat'); await p.click('[data-watch] li:nth-child(4) button'); ok(await p.isVisible('[data-watch] li:nth-child(4) p') && !await p.isVisible('[data-watch] li:nth-child(2) p'), 'home: aanname opent');
    await p.evaluate(() => scrollTo(0, 0)); await p.click('.lang summary'); await p.click('.lang a[lang=es]'); await p.waitForFunction(() => document.documentElement.lang === 'es'); ok(new URL(p.url()).pathname === '/es/', 'taalmenu naar Spaans', p.url()); await p.goBack(); await p.waitForFunction(() => document.documentElement.lang === 'nl'); ok(await p.title() !== '', 'terugknop');
    await p.fill('.ask-f input', 'Is Canada iets voor ons? <b>x</b>'); await p.click('.ask-f .btn'); await p.waitForSelector('.gate [data-enter]'); await p.click('[data-enter]'); ok(await p.inputValue('textarea[name=q]') === 'Is Canada iets voor ons? <b>x</b>', 'vraag gaat mee naar de demo'); await p.click('.mk [type=submit]'); ok((await p.textContent('.asked')).includes('<b>x</b>') && !await p.$('.asked b'), 'vraag als platte tekst'); ok((await p.$$('.res')).length === 1, 'demo onthoudt de richting');
    await p.click('[data-send]'); await p.waitForSelector('.form'); ok(await p.isVisible('.mine') && await p.isChecked('[name=scan]'), 'scan gaat mee naar contact'); let post; await p.route('**/bedankt/', r => { if (r.request().method() !== 'POST') return r.continue(); post = r.request().postData(); r.fulfill({ status: 200, body: 'ok' }); });
    await p.fill('[name=name]', 'Test'); await p.fill('[name=email]', 'test@example.com'); await p.check('[name=consent]'); await p.click('.form [type=submit]'); await p.waitForSelector('.done'); ok(/form-name=wachtlijst-nl/.test(post) && /demo=\w/.test(post), 'formulier verstuurt', post); ok(!p.errors.length, 'home: fouten', p.errors.join()); await p.context().close();
  },
  async demo() {
    const D = JSON.parse(readFileSync(pub + '/assets/demo-nl.json')); const p = await open(url('demo', 0)); ok(await p.isHidden('.desk') && await p.isVisible('.gate'), 'demo: eerst de poort'); await p.click('[data-enter]'); await p.click('[data-v=ex]'); ok((await p.$$('.exs .exb')).length === 6, 'demo: zes plannen');
    for (const k of ['scan', ...Object.keys(D.P)]) { await p.click(`.desk [data-v="${k}"]`); const t = await p.textContent('.desk'); ok(!/undefined|\[object/.test(t) && t.length > 900, 'demo: ' + k, t.length); ok((await p.$$('.desk a.src')).length > 2 && !await p.$('.desk a[href="#"]'), 'demo: bronnen ' + k); await p.click('.desk [data-v=ex]'); }
    await p.goto(s.url + url('demo', 0) + '?v=scan&step=1&pin=3'); await p.waitForSelector('.res'); ok((await p.$$('.res')).length === 3, 'demo: directe link'); ok(!p.errors.length, 'demo: fouten', p.errors.join()); await p.context().close();
  },
  /* telefoonmenu, zonder 3D, zonder script, rustige beweging, toetsenbord */
  async rest() {
    await Promise.all([async () => { const p = await open('/', PHONE); await p.click('.burger'); await p.waitForTimeout(350); ok(await p.isVisible('#nav a'), 'telefoon: menu open'); await p.keyboard.press('Escape'); await p.waitForTimeout(350); ok(await p.isHidden('#nav a'), 'telefoon: Escape sluit'); await p.click('.burger'); await p.click('#nav li:nth-child(3) a'); await p.waitForFunction(() => document.body.dataset.page === 'markets'); ok(await p.evaluate(() => !document.querySelector('main').inert), 'telefoon: menu dicht na keuze'); await p.context().close(); },
      async () => { const p = await open('/', {}, '?3d=0'); await p.waitForSelector('.flat.ready'); const u = await p.evaluate(() => getComputedStyle(document.querySelector('.win')).backgroundImage.match(/url\("(.*?)"\)/)?.[1]); ok(u && (await p.request.get(u)).ok(), 'zonder 3D: stilstaand beeld', u); await p.selectOption('[data-tune] [name=sector]', 'agri'); ok(!p.errors.length, 'zonder 3D: fouten', p.errors.join()); await p.context().close(); },
      async () => { const p = await open('/', { javaScriptEnabled: false }, ''); ok(await p.isVisible('.win:nth-child(4) h2') && await p.isVisible('.board .nr'), 'zonder script: leesbaar'); await p.context().close(); },
      async () => { const p = await open('/', { reducedMotion: 'reduce' }, '?pin=3'); await p.waitForSelector('.ready'); await p.waitForTimeout(600); ok(await p.evaluate(() => getComputedStyle(document.querySelector('.win.long'), '::after').display === 'none'), 'rustig: geen lange scroll'); ok(!p.errors.length, 'rustig: fouten', p.errors.join()); await p.context().close(); },
      async () => { const p = await open('/'); const seen = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('Tab'); seen.push(await p.evaluate(() => { const e = document.activeElement, r = e.getBoundingClientRect(); return [e.className || e.tagName, r.top >= -1 && r.bottom <= innerHeight + 1, getComputedStyle(e).outlineStyle !== 'none']; })); } ok(seen[0][0] === 'skip' && seen.every(x => x[1] && x[2]), 'toetsenbord: zichtbaar en in beeld', JSON.stringify(seen)); await p.context().close(); },
      async () => { const p = await open('/bestaat-niet/', { noworld: 1 }); p.errors = p.errors.filter(e => !/404/.test(e)); await p.waitForFunction(() => window.S?.world); ok(await p.isVisible('h1') && !p.errors.length, '404', p.errors.join()); await p.context().close(); },
      async () => { const p = await open('/'); await settle(p); const y = await p.evaluate(() => { const q = document.querySelector('.win').getBoundingClientRect(); return q.height; }); ok(y > 800, 'eerste venster vult het scherm'); await p.context().close(); }].map(f => f()));
  }
};
const t = Date.now(); try { await Promise.all(Object.entries(parts).filter(([k]) => !only.length || only.includes(k)).map(async ([k, f]) => { try { await f(); console.log('klaar:', k, Math.round((Date.now() - t) / 1000) + ' s'); } catch (e) { ok(false, k + ' brak af', e.message.slice(0, 400)); } })); } finally { await b.close(); s.close(); }
console.log(bad.length ? `${bad.length} van ${n} controles fout` : `${n} controles goed`); process.exitCode = bad.length ? 1 : 0;
