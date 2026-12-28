/* De eigen Kansenscan: de bezoeker stelt hem zelf samen, daarna volgt het oordeel. Dit is het hart van de demo.
   Hier komt straks de AI. uitkomst() geeft nu een vaste uitkomst terug, opgebouwd uit data.js en plans.js; de schermen lezen alleen dat resultaat.
   Wie de AI koppelt, vervangt uitkomst() door het antwoord van de AI in dezelfde vorm, zet er bronnen bij en haalt PROEF weg. */
import { COPY as C, LANGS } from './copy.js';
import { DATA as D } from './data.js';
import { answer } from './answer.js';
import { PLANS } from './plans.js';
import { LAND, SECTS, examples, icon, straks } from './choose.js';
import { oordeel } from './scan.js';

export const GOALS = Object.keys(C.demo.goals), SECONDS = 5.4; // zo lang duurt het onderzoek in beeld
/* staat in beeld bij elke vaste uitkomst, zodat niemand die voor een echte AI-analyse houdt. Weghalen zodra de AI is gekoppeld */
export const PROEF = {
  tag: ['Proefversie', 'Trial version', 'Versión de prueba'],
  p: ['De AI is nog niet gekoppeld. Het oordeel en de teksten hieronder zijn vaste voorbeelden per sector. Je omschrijving telt nog niet mee.', 'The AI is not connected yet. The verdict and texts below are fixed examples by sector. Your description does not count yet.', 'La IA aún no está conectada. La conclusión y los textos siguientes son ejemplos fijos por sector. Su descripción todavía no se toma en cuenta.']
};

/* wat je kiest (sector en richting) -> oordeel, waar, eerste stap en wat de AI blijft volgen */
export function uitkomst(L, { s, dir }) {
  const t = a => a[L], out = dir === 'out', a = answer(L, LAND, s, dir), u = PLANS[`${LAND}-${s}-${dir}`];
  return {
    naam: t(out ? C.countries[LAND] : C.nl), oordeel: u?.oordeel === 'doen' ? 0 : 1, kern: t(out ? C.intro[LAND] : C.introIn[LAND]),
    punten: [a.opp, ...out ? [[t(C.waarK), t(C.waar[s].t)]] : [], a.req], stap: a.rec, waarom: a.step, volg: [LAND, 'all'].map(k => t(C.demo[out ? 'guardOut' : 'guardIn'][k]))
  };
}

export function maak(L, { s, dir, goal }, h = 'h2') {
  const T = C.demo, t = a => a[L], Q = T.steps;
  const group = (i, cls, label, items) => `<div class="stap"><p class="lab" id="stap${i}"><b>${i}</b>${t(label)}</p><div class="${cls}" role="group" aria-labelledby="stap${i}">${items.join('')}</div></div>`;
  const opt = (k, on, body) => `<button type="button" data-k="${k}" aria-pressed="${on}">${body}</button>`;
  return `<${h}>${t(T.h)}</${h}><p class="pq">${t(T.p)}</p><button type="button" class="txtb" data-naar="voorbeelden">${t(T.first)}</button>`
    + `<div class="stap"><label class="lab" for="eigen"><b>1</b>${t(Q.q)}</label><textarea id="eigen" rows="3" maxlength="800" placeholder="${t(T.ph)}"></textarea></div>`
    + group(2, 'ways', Q.dir, ['out', 'in'].map(k => opt(k, k === dir, `<span>${t(C.naar[k])}</span>`)))
    + group(3, 'secs', Q.sector, SECTS.map(k => opt(k, k === s, `${icon(k)}<span>${t(D.SECTORS[k])}</span>`)))
    + group(4, 'ways', Q.goal, GOALS.map(k => opt(k, k === goal, `<span>${t(T.goals[k])}</span>`)))
    + `<div class="tools"><button type="button" class="btn big main go">${t(T.go)}</button></div>`
    + `<div class="vbn" id="voorbeelden"><h3 tabindex="-1">${t(T.exH)}</h3><p>${t(T.exP)}</p>${examples(L)}${straks(L)}</div>`;
}

const kop = (L, st, h, titel) => `<div class="phead"><p class="lab">${C.demo.mine[L]}</p><${h}>${titel}</${h}><p class="vraagje"></p><p class="tags">${[C.naar[st.dir], D.SECTORS[st.s], C.demo.goals[st.goal]].map(x => `<span>${x[L]}</span>`).join('')}</p><p class="meta"><b>${PROEF.tag[L]}</b> ${PROEF.p[L]}</p>`;

/* het onderzoek: de stappen worden een voor een afgevinkt terwijl de scan over de kaart loopt */
export const denk = (L, st, h = 'h2') => `${kop(L, st, h, C.demo.busyH[L])}</div><ol class="denk" role="status">${C.demo.work.map(x => `<li><i></i>${x[L]}</li>`).join('')}</ol><div class="tools"><button type="button" class="btn line slaover">${C.demo.skipScan[L]}</button><i class="vp"></i></div>`;

export function uitslag(L, st, h = 'h2') {
  const T = C.demo, t = a => a[L], u = uitkomst(L, st), { root } = LANGS[L], ask = (k, cls, label) => `<a class="btn ${cls}" href="${root}#contact" data-int="${k}">${t(label)}</a>`;
  return `${kop(L, st, h, t(st.dir === 'out' ? T.resOut : T.resIn))}<div class="acts"><button type="button" class="txtb pas">${t(T.edit)}</button><button type="button" class="txtb pdf">${t(T.print)}</button></div></div>`
    + `<div class="oord"><section><div class="top"><h3>${u.naam}</h3>${oordeel(L, u.oordeel)}</div><p class="kern">${u.kern}</p><ul>${u.punten.map(([k, p]) => `<li><b>${k}.</b> ${p}</li>`).join('')}</ul></section></div>`
    + `<div class="besluit"><h3>${t(C.step)}</h3><p>${u.stap}</p><p class="why">${u.waarom}</p><a class="btn" href="${root}demo/?c=${LAND}&amp;s=${st.s}&amp;d=${st.dir}&amp;v=plan" data-plan="${LAND},${st.s},${st.dir}">${t(T.toPlan)}</a></div>`
    + `<div class="gat volg"><h3>${t(T.guard)}</h3><p>${t(T.guardP)}</p><ul>${u.volg.map(x => `<li>${x}</li>`).join('')}</ul></div>`
    + `<div class="own"><h3>${t(T.next)}</h3><p>${t(T.nextP)}</p></div><p class="foot">${t(T.foot)}</p>`
    + `<div class="tools">${ask('scan', 'line', T.advB)}${ask('assistant', 'main', T.keepB)}</div>`;
}
