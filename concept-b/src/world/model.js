/* Het rekenmodel van het prototype. Geen AI: vaste, zichtbare cijfers en gewichten, door Buuren.AI gekozen om te laten zien
   hoe eigenschappen van een organisatie de uitkomst veranderen. De uitleg op het scherm (demo) leest dezelfde getallen. */
export const LANDS = ['can', 'usa', 'mex'], SECTORS = ['agri', 'energy', 'industry', 'trade', 'water', 'health', 'tech', 'other'];
/* marktvraag van 0 tot 10, per sector: Canada, VS, Mexico, en als laatste Nederland (bij de richting naar Nederland) */
const DEMAND = { agri: [8, 7, 8, 7], energy: [7, 6, 7, 7], industry: [6, 8, 9, 8], trade: [6, 7, 6, 8], water: [7, 7, 7, 5], health: [7, 9, 7, 8], tech: [7, 9, 6, 8], other: [6, 7, 6, 6] };
/* hoe vast ligt het beleid, en hoe makkelijk kom je binnen (0 tot 10); drempel = hoeveel slagkracht de markt vraagt */
const OUT = { can: { policy: 8, entry: 6, bar: 5 }, usa: { policy: 3, entry: 4, bar: 8 }, mex: { policy: 6, entry: 7, bar: 4 } };
const IN = { can: { policy: 8, entry: 6, bar: 5 }, usa: { policy: 7, entry: 6, bar: 5 }, mex: { policy: 6, entry: 5, bar: 5 } };
export const DEFAULT = { dir: 'out', from: 'mex', sector: 'industry', size: 1, budget: 1, exp: 1, risk: 1 };
export const LIMITS = [72, 60, 45]; // nu starten, voorbereiden, volgen; daaronder niet doen

export function score(p, c) {
  const inn = p.dir === 'in', f = (inn ? IN : OUT)[c], demand = DEMAND[p.sector][inn ? 3 : LANDS.indexOf(c)];
  const power = p.size * 1.4 + p.budget * 2.2 + p.exp * 1.4, fit = Math.max(0, Math.min(10, 7 + (power - f.bar) * 1.1)); // slagkracht 0..10
  const parts = [['demand', demand, 4], ['policy', f.policy, [4, 3, 1.5][p.risk]], ['entry', f.entry, 2], ['fit', fit, 3]];
  const w = parts.reduce((s, x) => s + x[2], 0), total = Math.round(parts.reduce((s, x) => s + x[1] * x[2], 0) / w * 10);
  return { total, verdict: LIMITS.findIndex(l => total >= l) < 0 ? 3 : LIMITS.findIndex(l => total >= l), parts };
}
/* de gebieden waar de kans in het reliëf het hoogst staat: [lengte, breedte, gewicht], de eerste krijgt het label */
export const REGIONS = {
  can: { agri: [[-82.6, 42.3, 1], [-123, 49.2, .6]], energy: [[-72, 47.5, 1], [-114, 52, .7]], industry: [[-79.6, 43.9, 1], [-73.6, 45.8, .7], [-97, 50, .4]], trade: [[-79.6, 43.9, 1], [-122.6, 49.5, .8]], water: [[-79.6, 43.9, 1], [-123, 49.3, .6]], health: [[-79.6, 43.9, 1], [-73.6, 45.8, .8]], tech: [[-73.6, 45.8, 1], [-79.6, 43.9, .9], [-122.6, 49.5, .5]], other: [[-79.6, 43.9, 1], [-73.6, 45.8, .6]] },
  usa: { agri: [[-120, 37, 1], [-84, 40.5, .6]], energy: [[-99, 31.8, 1], [-94, 42, .6]], industry: [[-87, 41.5, 1], [-97, 32.5, .8], [-81, 35, .5]], trade: [[-75, 40.8, 1], [-117.5, 34.5, .8]], water: [[-91, 30.6, 1], [-81.4, 28, .7]], health: [[-72, 42.6, 1], [-118, 34.6, .7], [-79, 36, .6]], tech: [[-111.9, 33.6, 1], [-121, 37.6, .9], [-97.5, 31, .6]], other: [[-75, 40.8, 1], [-88, 41.8, .7], [-97, 32.5, .6]] },
  mex: { agri: [[-100.6, 20.8, 1], [-107, 24.8, .8]], energy: [[-110.6, 29.4, 1], [-89.6, 20.4, .6]], industry: [[-100.4, 25.6, 1], [-99.2, 19.6, .9], [-103.4, 20.8, .8]], trade: [[-99.2, 19.6, 1], [-100, 25.8, .7]], water: [[-99.2, 19.6, 1], [-100.4, 25.6, .7]], health: [[-100.4, 25.6, 1], [-115.8, 31.6, .7]], tech: [[-103.4, 20.8, 1], [-100.4, 25.6, .7]], other: [[-99.2, 19.6, 1], [-100.4, 25.6, .8]] }
};
