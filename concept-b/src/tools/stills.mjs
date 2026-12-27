/* Maakt de stilstaande beelden (zonder 3D), het deelbeeld en de iconen. Gebruik na npm run build: npm run stills [scène ...] */
import { mkdirSync, writeFileSync } from 'node:fs';
import { SCENES } from '../world/scenes.js';
import { chrome, serve, settle } from './serve.mjs';
const pub = new URL('../../public/', import.meta.url).pathname, only = process.argv.slice(2); mkdirSync(pub + 'assets/stills', { recursive: true });
const dots = ['1110', '1001', '1110', '1001', '1110'].flatMap((r, y) => [...r].map((v, x) => v === '1' ? `<circle cx="${20 + x * 8}" cy="${16 + y * 8}" r="3.5" fill="${y === 2 && x === 1 ? '#ff3b14' : '#fff'}"/>` : '')).join('');
const icon = rx => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rx}" fill="#0d0f15"/>${dots}</svg>`;
const extra = { politics: { hot: ['usa'] }, night: { hot: ['usa', 'mex', 'can'] }, mexico: { sector: 'industry', focus: 'mex' } };
const s = await serve(), b = await chrome();
try {
  await Promise.all([['', 1440, 900], ['-tall', 480, 860]].map(async ([suf, width, height]) => {
    const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: suf ? 1.5 : 1 }); await p.goto(s.url + '/?step=1&pin=1.2'); await p.waitForFunction(() => window.S?.world); await p.addStyleTag({ content: 'body > :not(canvas) { display: none !important }' });
    for (const k of Object.keys(SCENES)) { if (only.length && !only.includes(k)) continue; await p.evaluate(([k, x]) => S.show(k, x), [k, extra[k] || {}]); await settle(p); await p.screenshot({ path: `${pub}assets/stills/${k}${suf}.jpg`, type: 'jpeg', quality: 62 }); }
  }));
  if (!only.length) {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.goto(s.url + '/?step=1&pin=1.2'); await p.waitForFunction(() => window.S?.world); await settle(p);
    await p.addStyleTag({ content: '.bar .tools, #nav, .proto, .first .box > :not(h1), #tags { display: none !important } .bar { height: 110px; padding: 0 56px } .logo { font-size: 30px } .mark { height: 46px } .stick { padding: 130px 56px } .stick::before { width: 100% } h1 { font-size: 72px !important }' });
    await p.screenshot({ path: pub + 'assets/og.jpg', type: 'jpeg', quality: 84 }); writeFileSync(pub + 'favicon.svg', icon(14));
    for (const [n, z, rx] of [['favicon', 48, 14], ['apple-touch-icon', 180, 0], ['icon-512', 512, 0]]) { await p.setViewportSize({ width: z, height: z }); await p.setContent(`<style>*{margin:0}svg{display:block;width:100vw}</style>${icon(rx)}`); await p.screenshot({ path: `${pub}${n}.png`, omitBackground: true }); }
  }
} finally { await b.close(); s.close(); }
