// De doorlopende lijn: het merkidee van de site. Rij 0 = mens, 1 = samen, 2 = AI.
export const LANES = ['human', 'together', 'ai'];

/** Pad door de middens van alle taken. Liggend op desktop, staand op mobiel. */
export function linePath(lanes, vertical = false) {
  const p = (along, across) => (vertical ? `${across} ${along}` : `${along} ${across}`);
  const r = (n) => +n.toFixed(3);
  const at = lanes.map((l) => r(l + 0.5));
  let d = `M${p(0, at[0])}L${p(0.5, at[0])}`;
  for (let i = 1; i < at.length; i++) d += `C${p(i, at[i - 1])} ${p(i, at[i])} ${p(i + 0.5, at[i])}`;
  return `${d}L${p(at.length, at.at(-1))}`;
}
