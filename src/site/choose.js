/* Het keuzescherm van de demo als html. De bouwstap zet het in /demo/, zodat de pagina meteen eigen tekst heeft;
   in de browser maakt demo.js er met dezelfde functie een werkend scherm van. */
import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';
import { PLANS } from './plans.js';

export const LANDS = Object.keys(C.countries), SECTS = Object.keys(D.SECTORS);
const ICON = {
  agri: 'M12 21V10M12 14c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7ZM12 11c0-4 2-6.5 7-7 0 4.5-2.5 7-7 7Z', energy: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z', industry: 'M3 20V9l6 4V9l6 4V4h5v16H3ZM8 17h1M12 17h1M16 17h1',
  trade: 'M3 7h18v11H3zM7 7v11M12 7v11M17 7v11', water: 'M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11Z', health: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', tech: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  other: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
  swap: 'M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4'
};
export const icon = k => `<span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ICON[k]}"/></svg></span>`;

/* de zes uitgewerkte plannen, met de handelsrichting van deze taal vooraan; staat in de demo en op de homepage */
export const examples = L => `<div class="uitg">${Object.keys(PLANS).sort((a, b) => b.endsWith(LANGS[L].dir) - a.endsWith(LANGS[L].dir)).map(k => { const [c, s, d] = k.split('-'); return `<a class="${c}" href="${LANGS[L].root}demo/?c=${c}&amp;s=${s}&amp;d=${d}&amp;v=plan" data-plan="${c},${s},${d}">${PLANS[k].titel[L]}</a>`; }).join('')}</div>`;

export function chooser(L, { c, s, dir }, h = 'h2') {
  const T = C.demo, t = a => a[L], nl = t(C.nl), land = t(C.countries[c]), deep = PLANS[`${c}-${s}-${dir}`];
  const group = (i, cls, items) => `<div class="stap"><p class="lab" id="stap${i}"><b>${i + 1}</b>${t(T.steps[i])}</p><div class="${cls}" role="group" aria-labelledby="stap${i}">${items.join('')}</div></div>`;
  const opt = (k, on, body, cls = '') => `<button type="button"${cls && ` class="${cls}"`} data-k="${k}" aria-pressed="${on}">${body}</button>`;
  return `<${h}>${t(T.h)}</${h}><p class="lab kop">${t(T.deepH)}</p>${examples(L)}<div class="zelf"><p class="lab kop">${t(T.deepOf)}</p>`
    + group(0, 'lands', LANDS.map(k => opt(k, k === c, `<span>${t(C.countries[k])}</span>`, k)))
    + group(1, 'ways', [['out', nl, land], ['in', land, nl]].map(([d, a, b]) => opt(d, d === dir, `<span>${a}<i class="arr"></i>${b}</span>`)))
    + group(2, 'secs', SECTS.map(k => opt(k, k === s, `${icon(k)}<span>${t(D.SECTORS[k])}</span>`)))
    + `<blockquote><span class="lab">${t(deep ? T.deep : T.q)}</span><p>${deep ? t(deep.vraag) : answer(L, c, s, dir).question}</p></blockquote>`
    + `<p class="foot">${t(deep ? T.aboutDeep : T.about)}</p><div class="tools"><button type="button" class="btn big main go">${t(T.go)}</button></div></div>`;
}
