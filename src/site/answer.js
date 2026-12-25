/* Zoekt bij land, sector en richting de vooraf geschreven inhoud op. */
import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
const ISO = { can: '124', usa: '840', mex: '484' };
export function answer(L, c, s, dir) {
  /* de voorbeeldvragen bij landbouw gaan in Canada en Mexico over kastechniek, dus daar de eisen voor apparatuur */
  const t = a => a[L].replace(/€ /g, '€\u00a0'), n = ISO[c], out = dir === 'out', R = D.REQ_OUT[n], ag = D.AGREEMENTS[n];
  return {
    question: t(D.Q[n][s][dir]), country: t(C.countries[c]), sector: t(D.SECTORS[s]),
    opp: [t(out ? C.opp : C.flow), t(out ? D.OPP[n][s] : D.FLOW[n])],
    tariff: [t(ag.t), t(ag[dir]), t(ag.w)],
    req: [t(C.req), t(out ? (s === 'agri' && c !== 'usa' ? R.any : R[s] || R.any) : D.REQ_IN[s])],
    choice: t((D.ADVICE[s] || D.ADVICE.other)[out ? 0 : 1]),
    rec: t((D.RECOMMEND[s] || D.RECOMMEND.other)[out ? 0 : 1]),
    local: t(out ? D.LOCAL[n] : C.localNL), step: t(D.STEP[dir])
  };
}
