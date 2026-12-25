/* Het scenario: per hoofdstuk licht, kleur, zee, camera en schip.
   pos/look met rel:1 zijn ten opzichte van het schip.
   sh = [verschuiving desktop x,y, mobiel x,y] van het beeld als deel van het scherm (ruimte voor tekst). */
export const CH = [
  { id: 'start', vc: '#1c3c6e', veil: [.82, 0, 0], top: '#12295a', mid: '#3f6fa6', hor: '#f4bd8f', sun: '#ffe9bd', sunAt: [1, .19, -.36], sunR: 0.17, rays: 0.12, glow: 0.85, light: [-.75, .55, .5], lt: '#fff0da', sd: '#4f6596', fog: .0062, cloud: 0, deep: '#0c2248', sea: '#1f4a7c', crest: '#f3cfae', shal: '#4f8fb4', night: .15,
    pos: [-21.7, 1.6, 8.9], look: [0, 3.5, .3], rel: 1, fov: 40, sh: [-.235, .02, .03, .06], size: 20, m: { veil: [0, 0, .9], reach: .48, soft: .17, dusk: .7, vc: '#1b2a49', pos: [-38, 2.6, 13], look: [0, 3.2, .3], sh: [0, 0, .02, -.05], sunR: .09, sunAt: [1, .004, -.42] } },
  { id: 'vertrek', vc: '#1f4b57', veil: [.62, 0, 0], top: '#508796', mid: '#9fbbb9', hor: '#f2e2c5', sun: '#fbf1d3', sunAt: [1, .3, -.5], sunR: .06, rays: 0, glow: .8, light: [-.45, .75, .5], lt: '#fcf2df', sd: '#677c89', fog: .0035, cloud: 1, deep: '#204d5b', sea: '#316b76', crest: '#e6f1e8', shal: '#89bdb3', night: 0,
    pos: [-46, 27, 41], look: [16, 0, -9], fov: 36, sh: [-.21, 0, 0, -.16], size: 75, m: { veil: [0, 0, .92], pos: [-62, 40, 52] } },
  { id: 'mist', vc: '#d3dad8', veil: [0, .7, 0], top: '#79878e', mid: '#9aa6aa', hor: '#cbd1ce', sun: '#dfe4df', sunAt: [-1, .25, .2], sunR: .05, rays: 0, glow: .4, light: [-.5, .7, .4], lt: '#e5eae6', sd: '#829096', fog: .0145, cloud: 0, deep: '#4a5c65', sea: '#697c83', crest: '#d5dcda', shal: '#95aaa9', night: .1,
    pos: [26, 9.2, 9.9], look: [-20, 2.6, -1], rel: 1, fov: 42, sh: [.25, .06, .04, -.2], size: 32, m: { veil: [0, 0, .94], vc: '#33454f', pos: [37.2, 11.9, 11.2], look: [-20, 2.6, 1.5] } },
  { id: 'licht', vc: '#14232f', veil: [0, .62, 0], top: '#192a3c', mid: '#2c4f5e', hor: '#d9b68f', sun: '#f8e0ad', sunAt: [-1, .06, -.75], sunR: .07, rays: 0.08, glow: .9, light: [-.6, .5, .55], lt: '#f9dbb4', sd: '#4c6071', fog: .0055, cloud: .3, deep: '#162a38', sea: '#274958', crest: '#e5ccaa', shal: '#4e7d81', night: .75,
    pos: [-97, 4.6, 34], look: [-131, 5.6, -3], fov: 42, sh: [.25, .17, .02, -.13], size: 40, m: { veil: [0, 0, .95], reach: .84, pos: [-108, 5, 33] } },
  { id: 'koers', vc: '#1d3a5e', veil: [0, .78, 0], top: '#2c4f78', mid: '#4f7699', hor: '#a9c3cd', sun: '#fcf4db', sunAt: [-.8, .5, -.4], sunR: .05, rays: 0, glow: .5, light: [-.35, .8, .5], lt: '#fefaf1', sd: '#667a92', fog: .0023, cloud: .8, deep: '#23496f', sea: '#35648f', crest: '#ebf3f2', shal: '#7fb5bc', night: 0,
    pos: [-128, 66, 78], look: [-236, -4, 18], fov: 40, sh: [.28, .1, .02, -.03], size: 130, m: { veil: [0, 0, .95], pos: [-118, 92, 96] } },
  { id: 'loods', vc: '#dbe4de', veil: [0, .72, 0], top: '#40748d', mid: '#91b2b8', hor: '#efddbd', sun: '#fbeec8', sunAt: [-1, .14, .55], sunR: .08, rays: 0, glow: 1, light: [.35, .6, .75], lt: '#fcefd9', sd: '#677a89', fog: .0062, cloud: 1, deep: '#1f4756', sea: '#2f6671', crest: '#f3e9d4', shal: '#86b8b2', night: 0,
    pos: [16.1, 3.2, 22.9], look: [-3, 3.4, -1], rel: 1, fov: 42, sh: [.25, .16, .02, -.14], size: 32, m: { veil: [0, 0, .95], vc: '#17323d', pos: [16.1, 3.7, 23.6] } },
  { id: 'overzicht', vc: '#17414c', veil: [.5, 0, 0], top: '#2f6470', mid: '#86b0b4', hor: '#d4e4e5', sun: '#fcf4db', sunAt: [-.8, .5, -.4], sunR: .05, rays: 0, glow: .3, light: [-.5, .75, .35], lt: '#fefaf1', sd: '#63778f', fog: .00018, cloud: 0, deep: '#1c4c58', sea: '#2d6672', crest: '#ddebeb', shal: '#7ab3b9', night: 0,
    pos: [-152, 775, 622], look: [-162, 0, 132], fov: 40, sh: [-.17, 0, 0, -.19], size: 330, m: { veil: [0, 0, .8], pos: [-135, 1310, 866], look: [-141, 0, 86] } },
  { id: 'demo', vc: '#172540', veil: [.5, 0, 0], top: '#1b2a49', mid: '#35507a', hor: '#8fa6bd', sun: '#fbe6c4', sunAt: [-.8, .5, -.4], sunR: .02, rays: 0, glow: .1, light: [-.5, .75, .35], lt: '#f4f1ea', sd: '#4d6288', fog: .0004, cloud: 0, deep: '#1c3157', sea: '#27436e', crest: '#7f9abb', shal: '#4d7295', night: .1,
    pos: [-122, 850, 670], look: [-130, 0, 122], fov: 36, sh: [-.23, 0, 0, -.2], size: 330, m: { veil: [0, 0, .94], reach: .86, pos: [-135, 1310, 866], look: [-141, 0, 86] } },
  { id: 'samen', vc: '#14264a', veil: [.7, 0, 0], top: '#10234a', mid: '#345f92', hor: '#efb088', sun: '#ffe2b0', sunAt: [-.8, .085, -.62], sunR: 0.14, rays: 0.1, glow: 1, light: [.7, .5, .55], lt: '#f9d8b4', sd: '#42435a', fog: .0062, cloud: 0, deep: '#141d2c', sea: '#253648', crest: '#e4b28d', shal: '#3f5662', night: .8,
    pos: [21.1, 5, 18.6], look: [0, 3.2, 0], rel: 1, fov: 42, sh: [-.19, 0, .02, -.27], size: 24, m: { veil: [0, 0, .94], reach: .9, pos: [33.5, 6.5, 28.5] } },
  { id: 'aanbod', vc: '#0d1320', veil: [.5, .5, .5], top: '#101625', mid: '#1c283c', hor: '#354e62', sun: '#fbeed0', sunAt: [-.9, .42, .3], sunR: .035, rays: 0, glow: .45, light: [.3, .8, .45], lt: '#adc0dc', sd: '#353f58', fog: .008, cloud: .5, deep: '#0f1624', sea: '#1c2b3d', crest: '#9bb2c0', shal: '#354e62', night: 1,
    pos: [42.2, 28.1, 37.2], look: [-4, 1, 0], rel: 1, fov: 44, sh: [0, .62, 0, .5], size: 34 },
  { id: 'aan-boord', vc: '#111c33', veil: [.6, 0, 0], top: '#11264c', mid: '#3a689a', hor: '#f0b88c', sun: '#ffe6b8', sunAt: [-1, .14, .5], sunR: 0.15, rays: 0.1, glow: 1, light: [.7, .5, -.6], lt: '#f8d3ab', sd: '#484c65', fog: .0062, cloud: 0, deep: '#152032', sea: '#273e52', crest: '#e9c5a2', shal: '#3f5662', night: 1,
    pos: [21.1, 1.5, -10.2], look: [0, 3.4, 0], rel: 1, fov: 42, sh: [-.2, .02, 0, -.27], size: 22, m: { veil: [0, 0, .6], pos: [36, 2.4, -14.9], sunR: .14 } }
];

/* de drie landen: zelfde opzet, maar buiten de vaste lijn. De wereldkaart (hoofdstuk 6) vliegt ernaartoe als je een land kiest */
export const LAND = {
  can: { ship: [-233, 25], hd: 1.04, id: 'canada', top: '#577e8f', mid: '#a2bbc0', hor: '#edf1e8', sun: '#fdfae8', sunAt: [.6, .35, -.8], sunR: .05, rays: 0, glow: .5, light: [-.6, .55, .5], lt: '#fafaef', sd: '#597183', fog: .0024, cloud: .9, deep: '#1f4454', sea: '#2c5f6d', crest: '#e9f1ee', shal: '#89b6b4', night: 0,
    pos: [-263, 101, 88], look: [-290, 0, -18], fov: 40, sh: [-.17, .02, 0, -.17], size: 95, m: { pos: [-250, 128, 104], look: [-290, 0, -18] } },
  usa: { ship: [-236, 40], hd: 1.45, id: 'vs', top: '#477896', mid: '#9fbabd', hor: '#f0e2bf', sun: '#faf0c5', sunAt: [-.7, .3, -.7], sunR: .06, rays: 0, glow: .9, light: [.6, .55, .5], lt: '#fcf3d9', sd: '#7b7586', fog: .002, cloud: .9, deep: '#23526b', sea: '#336f85', crest: '#efefe0', shal: '#8abbb9', night: 0,
    pos: [-288, 114, 152], look: [-299, 0, 30], fov: 42, sh: [-.17, .02, 0, -.17], size: 95, m: { pos: [-292, 138, 176], look: [-308, 0, 34] } },
  mex: { ship: [-300, 95], hd: 1.12, id: 'mexico', top: '#1b3f73', mid: '#5f8fb8', hor: '#f6cd9c', sun: '#faedbd', sunAt: [-.35, .2, -1], sunR: .1, rays: 0.08, glow: 1, light: [-.65, .5, .45], lt: '#fae8c4', sd: '#755c72', fog: .0042, cloud: 0, deep: '#215964', sea: '#2c787a', crest: '#f2e5ca', shal: '#9ecdbc', night: .1,
    pos: [-298, 46, 146], look: [-329, 0, 85], fov: 42, sh: [-.17, .02, 0, -.17], size: 75, m: { pos: [-292, 50, 160], look: [-330, 0, 84] } }
};

/* vaarroute van het schip per hoofdstuk: x, z */
export const SAIL = [[-37, -1], [-46, 0], [-92, 4], [-118, 9], [-142, 10], [-226, 23], [-233, 25], [-60, 4], [-190, 56], [-176, 48], [-160, 40]];
export const HEAD = [1, 1, 1, 1, 1, 1.04, 1.04, 1, 2, 2, 2].map(v => v * Math.PI);
export const ROUTES = {
  can: [[-150, 10], [-176, 6], [-200, -2], [-215, -5], [-221.5, -8]],
  usa: [[-150, 10], [-182, 17], [-214, 25], [-236, 23], [-246, 17.5]],
  mex: [[-150, 10], [-190, 34], [-224, 62], [-246, 82], [-262, 92], [-284, 88], [-303, 95], [-315, 104.5]],
  nl: [[72, -27], [64, -21.5], [50, -14], [22, -9], [-40, 0], [-100, 8], [-150, 10]]
};
