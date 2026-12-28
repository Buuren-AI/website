/* Het scenario: per hoofdstuk licht, lucht, zee, camera en schip.
   pos/look met rel:1 zijn ten opzichte van het schip. key = kleur en sterkte van het hoofdlicht, amb = omgevingslicht, exp = belichting, map = 0..1 kaartlijnen op het water.
   sh = [verschuiving desktop x,y, mobiel x,y] van het beeld als deel van het scherm (ruimte voor tekst). m = afwijkingen op een staand scherm. */
export const SECT = ['agri', 'energy', 'industry', 'trade', 'water', 'health', 'tech', 'other'];

const DUSK = { top: '#0b1c3f', mid: '#2b5585', hor: '#e8a77c', sun: '#ffb978', sunR: .040, glow: 1, cloud: .7, night: .35, key: ['#ffc391', 1.5], amb: .75, exp: 1, deep: '#04101f', tint: '#1d5673', fog: .0042, map: 0 };
export const CH = [
  { ...DUSK, id: 'start', vc: '#0c1a36', veil: [.80, 0, 0], sunAt: [1, .115, -.30], light: [-.35, .42, .62],
    pos: [-29.5, 2.3, 14.2], look: [0, 2.7, .2], rel: 1, fov: 33, sh: [-.215, .03, .03, .06], size: 17, m: { veil: [0, 0, .92], reach: .50, soft: .2, dusk: .55, pos: [-50, 3.6, 20], look: [0, 2.8, .3], sh: [0, 0, .01, -.05], sunAt: [1, .045, -.26] } },
  { ...DUSK, id: 'thuismarkt', vc: '#0f2444', veil: [.72, 0, 0], top: '#14305c', mid: '#4b7ba8', hor: '#c9d3da', sun: '#ffe0b8', sunAt: [1, .30, -.5], glow: .5, night: .3, key: ['#ffe2c4', 1.7], light: [-.45, .55, .5], amb: .8, fog: .0030, deep: '#061a30', tint: '#246585',
    pos: [-46, 25, 43], look: [16, 0, -9], fov: 36, sh: [-.20, 0, 0, -.16], size: 75, m: { veil: [0, 0, .92], pos: [-76, 40, 60], look: [0, 0, -4] } },
  { ...DUSK, id: 'politiek', vc: '#0f1f38', veil: [0, .74, 0], top: '#26384f', mid: '#5b7188', hor: '#8fa0ae', sun: '#dfe6ea', sunAt: [-1, .16, .16], sunR: .035, glow: .35, cloud: .2, night: .45, key: ['#dbe6ef', .8], light: [-.5, .7, .4], amb: .9, fog: .0165, deep: '#0c1c2c', tint: '#31566b',
    pos: [27, 10.5, 12.5], look: [-22, 2.4, -1.5], rel: 1, fov: 40, sh: [.25, .06, .04, -.2], size: 24, m: { veil: [0, 0, .94], pos: [40, 14, 14], look: [-20, 2.6, 1.5] } },
  { ...DUSK, id: 'kansenscan', vc: '#0a1730', veil: [0, .80, 0], top: '#071530', mid: '#1f4470', hor: '#5f86a8', sun: '#ffd9ac', sunAt: [.8, .16, -.7], glow: .35, cloud: .25, night: .75, key: ['#cfe3ff', 1.15], light: [-.55, .62, .35], amb: .8, fog: .0011, deep: '#04122a', tint: '#1b5a80', map: 1,
    pos: [-404, 118, 226], look: [-262, 0, 58], fov: 34, sh: [.20, .03, 0, -.19], size: 260, m: { veil: [0, 0, .94], pos: [-452, 190, 296], look: [-292, 0, 74] } },
  { ...DUSK, id: 'handelsassistent', vc: '#0a1730', veil: [0, .80, 0], top: '#0a1c3d', mid: '#2d5684', hor: '#8fa9c0', sun: '#ffdcb4', sunAt: [-1, .28, .3], glow: .4, cloud: .4, night: .55, key: ['#e2ecff', 1.25], light: [-.5, .7, .45], amb: .8, fog: .0032, deep: '#051630', tint: '#1f6186', map: .45,
    pos: [31, 26, 32], look: [-15, 0, -2], rel: 1, fov: 36, sh: [.22, .02, 0, -.18], size: 46, m: { veil: [0, 0, .94], pos: [44, 44, 46], look: [-12, 0, 2] } },
  { ...DUSK, id: 'bewaking', vc: '#071226', veil: [0, .80, 0], top: '#040d20', mid: '#122b4c', hor: '#33557a', sun: '#ffd1a0', sunAt: [-1, .075, -.9], sunR: .018, glow: .35, cloud: .35, night: 1, key: ['#a9c6ef', .55], light: [-.4, .6, .6], amb: .75, exp: 1.12, fog: .0036, deep: '#020a18', tint: '#123f5e',
    pos: [25, 8.5, 31], look: [-7, 1, -3], rel: 1, fov: 40, sh: [.22, .04, .02, -.17], size: 24, m: { veil: [0, 0, .95], pos: [30, 13, 40], look: [-4, 1, -2] } },
  { ...DUSK, id: 'mexico', vc: '#0a1730', veil: [0, 0, 0], top: '#0d2349', mid: '#376596', hor: '#a9bccb', sun: '#ffe6c4', sunAt: [-.5, .3, -1], glow: .4, cloud: .2, night: .5, key: ['#fff0dc', 1.6], light: [-.62, .55, .42], amb: .85, fog: .0021, deep: '#051a33', tint: '#1f6f8a', map: .8,
    pos: [-318, 84, 162], look: [-333, 0, 82], fov: 38, sh: [-.17, .01, 0, -.19], size: 72, m: { veil: [0, 0, .9], pos: [-320, 150, 228], look: [-333, 0, 82] } },
  { ...DUSK, id: 'jouw-scan', vc: '#0a1730', veil: [.62, 0, 0], top: '#0b1f42', mid: '#24497a', hor: '#7f9cb8', sun: '#ffe6c4', sunAt: [-.8, .5, -.4], sunR: .02, glow: .1, cloud: 0, night: .6, key: ['#e6efff', 1.35], light: [-.55, .62, .35], amb: .85, fog: .0004, deep: '#051630', tint: '#1c5b80', map: 1,
    pos: [-150, 610, 640], look: [-150, 0, 40], fov: 34, sh: [-.195, 0, 0, -.2], size: 460, m: { veil: [0, 0, .94], reach: .86, pos: [-140, 940, 900], look: [-142, 0, 50] } },
  { ...DUSK, id: 'advies', vc: '#101d36', veil: [0, .76, 0], top: '#17386a', mid: '#5f8fb8', hor: '#f3bf8f', sun: '#ffc78c', sunAt: [-.42, .13, .83], sunR: .036, glow: 1, cloud: .9, night: .3, key: ['#ffd3a6', 1.6], light: [.25, .42, -.75], amb: .8, fog: .0060, deep: '#06182b', tint: '#256a80',
    pos: [15, 4.4, -33], look: [-5, 2.8, 2], rel: 1, fov: 36, sh: [.17, .05, .02, -.15], size: 22, m: { veil: [0, 0, .95], pos: [19, 5.6, -41] } },
  { ...DUSK, id: 'prijzen', vc: '#050d1d', veil: [.42, .42, .42], top: '#050d1e', mid: '#122844', hor: '#2c4a69', sun: '#ffe0b4', sunAt: [-.9, .42, .3], sunR: .012, glow: .3, cloud: .3, night: 1, key: ['#a9c6ef', .7], light: [.3, .8, .45], amb: .75, fog: .0062, deep: '#030b19', tint: '#123f5e',
    pos: [42, 28, 38], look: [-4, 1, 0], rel: 1, fov: 42, sh: [0, .5, 0, .45], size: 30 },
  { ...DUSK, id: 'contact', vc: '#0c1a36', veil: [.70, 0, 0], sunAt: [-1, .09, .52], light: [.72, .40, -.45], top: '#0b1f46', mid: '#33608f', hor: '#efac80',
    pos: [30, 1.9, -15.5], look: [0, 2.7, 0], rel: 1, fov: 33, sh: [-.21, .02, 0, -.27], size: 18, m: { veil: [0, 0, .72], pos: [40, 3, -18] } }
];

/* schip per hoofdstuk: plek x, z; koers in delen van pi; schaal */
export const SHIP = [[-37, -1, 1, 1], [-46, 0, 1, 1], [-92, 4, 1, 1], [-172, 23, 1.14, 2.2], [-168, 20, 1.16, 1], [-206, 49, 1.2, 1], [-293, 89, 1.1, .8], [-150, 10, 1.03, 2.6], [-301, 94, 1.13, 1], [-300, 93.6, 1.13, 1], [-296, 92, 1.12, 1]];
/* onderwerpen in de mist (hoofdstuk politiek), in de volgorde van C.themas */
export const TOPICS = [[-124.5, 10.2, 9.4], [-134.9, 15.2, -10.3], [-116.1, 10.2, -15.1], [-108.8, 4.5, 8.3], [-122.9, 17.1, -22.6]];
/* vaarroute: x, z */
export const ROUTES = {
  mex: [[-150, 10], [-190, 34], [-224, 62], [-246, 81.5], [-258, 87.8], [-270, 89], [-284, 88.6], [-303, 95], [-315, 104.5]],
  nl: [[72, -27], [66, -24], [58, -23], [50, -20.3], [40, -14.5], [22, -9], [-40, 0], [-100, 8], [-150, 10]]
};
/* Waar een sector in Mexico sterk is: [plek, breedte, gewicht]. Alleen streken met een bron; water en 'andere sector' hebben geen vaste streek.
   Landbouw: Sinaloa, Jalisco en Michoacán hebben samen ongeveer 57% van de beschermde teelt (Mexico News Daily, cijfers 2019).
   Energie: 5.068 van de 9.203 MW uit de 46 toegewezen projecten ligt in Coahuila, Tamaulipas en Nuevo León (Infobae, 24-12-2026).
   Industrie en technologie: Nuevo León, Querétaro en Jalisco, zoals in data.js. Handel: Manzanillo is de grootste containerhaven (Mexico Business News, 2025); Veracruz ligt aan de kant van Europa.
   Gezondheid: de meeste buitenlandse investeringen gingen naar Baja California, Chihuahua en Mexico-Stad (Data México, 1999 tot en met 2024). */
export const SPOTS = {
  agri: [[[-356.8, 81.3], 7], [[-344.5, 100], 6, .8], [[-336.7, 104.9], 5, .7]], energy: [[[-338, 74.5], 7], [[-325, 87], 6, .85]],
  industry: [[[-331.5, 81.2], 6], [[-334.5, 98.2], 5.5, .85]], trade: [[[-347.5, 104.8], 5], [[-320.4, 107.2], 5, .85]],
  water: [], health: [[[-379, 48.4], 5.5], [[-348.9, 55.4], 6, .8], [[-329.4, 105.8], 5, .7]], tech: [[[-345.2, 99.5], 6], [[-331.5, 81.2], 5.5, .8]], other: []
};
