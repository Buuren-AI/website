/* Zoekt bij land, sector en richting de vooraf geschreven inhoud op. */
import { COPY as C } from './copy.js';
import { DATA as D } from './data.js';
const ISO = { can: '124', usa: '840', mex: '484' };
export function answer(L, c, s, dir) {
  const t = a => a[L].replace(/€ /g, '€\u00a0'), n = ISO[c], out = dir === 'out', ag = D.AGREEMENTS[n];
  const own = o => t(o[`${n}-${s}`]?.[out ? 0 : 1] || o[s][out ? 0 : 1]);
  return {
    question: t(D.Q[n][s][dir]), country: t(C.countries[c]), sector: t(D.SECTORS[s]),
    opp: [t(out ? C.opp : C.flow), t(out ? D.OPP[n][s] : D.FLOW[n])],
    tariff: [t(ag.t), t(ag[dir]), t(ag.w)],
    req: [t(C.req), t(out ? D.REQ_OUT[n][s] : D.REQ_IN[s])],
    choice: own(D.ADVICE),
    rec: own(D.RECOMMEND),
    local: t(out ? D.LOCAL[n] : C.localNL), step: t(D.STEP[dir])
  };
}
