/* node shot.cjs <uit-map> [a|b|c]: beelden van de stijlen, telefoon en computer */
const { chromium } = require('playwright'), path = require('path');
(async () => { const [out, only] = process.argv.slice(2), b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'] });
  for (const f of ['a-scan', 'b-water', 'c-dossier']) { if (only && f[0] !== only) continue;
    for (const [n, w, h, s] of [['tel', 390, 844, 3], ['pc', 1440, 900, 2]]) { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: s, reducedMotion: 'reduce' }); p.on('console', m => m.type() === 'error' && console.log(f, m.text())); p.on('pageerror', e => console.log(f, e.message));
      await p.goto('file://' + path.join(__dirname, f + '.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/${f}-${n}.png`, fullPage: true });
      console.log(f, n, await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollHeight])); await p.close(); } }
  await b.close(); })();
