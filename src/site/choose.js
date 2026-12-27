/* Gedeeld door homepage en demo: landen, sectoren, pictogrammen en de zes uitgewerkte plannen als voorbeelden. */
import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { PLANS } from './plans.js';

export const LANDS = Object.keys(C.countries), SECTS = Object.keys(D.SECTORS);
const ICON = {
  agri: 'M12 21V10M12 14c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7ZM12 11c0-4 2-6.5 7-7 0 4.5-2.5 7-7 7Z', energy: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z', industry: 'M3 20V9l6 4V9l6 4V4h5v16H3ZM8 17h1M12 17h1M16 17h1',
  trade: 'M3 7h18v11H3zM7 7v11M12 7v11M17 7v11', water: 'M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11Z', health: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', tech: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  other: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
  swap: 'M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4'
};
export const icon = k => `<span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${ICON[k]}"/></svg></span>`;

/* de zes uitgewerkte plannen, met de handelsrichting van deze taal vooraan: allemaal in de demo, de eerste drie op de homepage */
export const examples = (L, max) => `<div class="uitg">${Object.keys(PLANS).sort((a, b) => b.endsWith(LANGS[L].dir) - a.endsWith(LANGS[L].dir)).slice(0, max).map(k => { const [c, s, d] = k.split('-'); return `<a class="${c}" href="${LANGS[L].root}demo/?c=${c}&amp;s=${s}&amp;d=${d}&amp;v=plan" data-plan="${c},${s},${d}">${PLANS[k].titel[L]}</a>`; }).join('')}</div>`;
