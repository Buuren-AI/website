/* Het rekenvoorbeeld achter de drie deuren. Geen AI: elke keuze telt een vast aantal punten bij of af.
   De uitleg per land komt uit WHY in copy.mjs: de regel die het zwaarst weegt, vertelt het verhaal. */
export const LANDS = ['can', 'usa', 'mex'];
const BASE = { out: { can: 58, usa: 46, mex: 66 }, in: { can: 64, usa: 74, mex: 54 } };
const RULES = {
  maker: { can: 4, usa: -8, mex: 8 }, tech: { can: 8, usa: 14, mex: 0 }, kennis: { can: 12, usa: 4, mex: -2 },
  klein: { can: -6, usa: -22, mex: -10 }, groot: { can: 6, usa: 16, mex: 9 },
  laag: { can: 6, usa: -18, mex: -10 }, hoog: { can: 2, usa: 14, mex: 10 },
  ja: { can: 8, usa: 10, mex: 8 }
};
export const DEFAULT = { kind: 'maker', budget: 'midden', risk: 'midden', exp: 'nee', dir: 'out' };
export function judge(st) {
  return LANDS.map(c => {
    let score = BASE[st.dir][c], why = `${st.dir}-${c}`, top = 7;
    for (const k of [st.kind, st.budget, st.risk, st.exp]) {
      const r = RULES[k]; if (!r) continue;
      /* richting Nederland zijn de EU-regels voor alle drie gelijk, dus wegen de keuzes daar half */
      const d = r[c] * (st.dir === 'in' ? .5 : 1); score += d;
      if (st.dir === 'out' && Math.abs(d) >= top) { const key = k === 'ja' ? 'ja' : `${k}-${c}`; if (KEYS.has(key)) { top = Math.abs(d) + .1; why = key; } }
    }
    const o = score >= 72 ? 0 : score >= 52 ? 1 : score >= 32 ? 2 : 3;
    return { c, score, o, why, open: Math.max(0, Math.min(84, o === 3 ? 0 : (score - 26) * 1.5)) };
  });
}
export const KEYS = new Set(['maker-usa', 'maker-mex', 'tech-can', 'tech-usa', 'kennis-can', 'klein-usa', 'klein-mex', 'groot-usa', 'groot-mex', 'laag-usa', 'laag-mex', 'hoog-usa', 'hoog-mex', 'ja']);
