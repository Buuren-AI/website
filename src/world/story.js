/* Het scenario: per hoofdstuk licht, kleur, zee, camera en schip.
   pos/look met rel:1 zijn ten opzichte van het schip.
   sh = [verschuiving desktop x,y, mobiel x,y] van het beeld als deel van het scherm (ruimte voor tekst). */
export const CH = [
  { id: 'start', top: '#d93a22', mid: '#f0683a', hor: '#ffc27a', sun: '#ffe9b8', sunAt: [1, .19, -.36], sunR: .23, rays: .85, glow: 1, light: [-.75, .55, .5], lt: '#ffe6c2', sd: '#6e5a72', fog: .0062, cloud: 0, deep: '#0d2c3d', sea: '#17505f', crest: '#ffd49a', shal: '#3f8f8c', night: .15,
    pos: [-17.5, 1.5, 7.2], look: [0, 3.5, .3], rel: 1, fov: 40, sh: [-.235, .02, .03, .06], size: 20, m: { pos: [-23, 1.6, 7.8], sunR: .15, sunAt: [1, .13, -.42] } },
  { id: 'vertrek', top: '#3f9fb5', mid: '#a4d4cc', hor: '#ffe6b8', sun: '#fff3cf', sunAt: [1, .3, -.5], sunR: .06, rays: 0, glow: .8, light: [-.45, .75, .5], lt: '#fff3dc', sd: '#5d7f93', fog: .0035, cloud: 1, deep: '#0e5b70', sea: '#1d8391', crest: '#e2f5e6', shal: '#79cdbd', night: 0,
    pos: [-46, 27, 41], look: [16, 0, -9], fov: 36, sh: [-.21, 0, 0, -.16], size: 75, m: { pos: [-62, 40, 52] } },
  { id: 'mist', top: '#7d959c', mid: '#a5b7b8', hor: '#c9d3ce', sun: '#dfe5de', sunAt: [-1, .25, .2], sunR: .05, rays: 0, glow: .4, light: [-.5, .7, .4], lt: '#e4ebe6', sd: '#7c939c', fog: .019, cloud: 0, deep: '#48666f', sea: '#6b8a90', crest: '#d3dedb', shal: '#8fb0af', night: .1,
    pos: [21, 8.5, 8], look: [-20, 2.6, -1], rel: 1, fov: 42, sh: [.25, .06, .04, -.2], size: 32, m: { pos: [30, 11, 9], look: [-20, 2.6, 1.5] } },
  { id: 'licht', top: '#0f2a45', mid: '#1f5a70', hor: '#f0b878', sun: '#ffe2a6', sunAt: [-1, .06, -.75], sunR: .07, rays: .25, glow: .9, light: [-.6, .5, .55], lt: '#ffdcae', sd: '#41617c', fog: .0055, cloud: .3, deep: '#0c2c40', sea: '#1a5468', crest: '#f7cf98', shal: '#3f8a90', night: .75,
    pos: [-97, 4.6, 34], look: [-131, 5.6, -3], fov: 42, sh: [.25, .17, .02, -.13], size: 40, m: { pos: [-108, 5, 33] } },
  { id: 'koers', top: '#1b62ad', mid: '#5fa6d6', hor: '#d8ecea', sun: '#fff6d8', sunAt: [-.8, .5, -.4], sunR: .05, rays: 0, glow: .5, light: [-.35, .8, .5], lt: '#fffaf0', sd: '#5878a0', fog: .0023, cloud: .8, deep: '#0b4d8c', sea: '#1b6db4', crest: '#e8f6f4', shal: '#6cc3cf', night: 0,
    pos: [-128, 66, 78], look: [-236, -4, 18], fov: 40, sh: [.28, .1, .02, -.03], size: 130, m: { pos: [-118, 92, 96] } },
  { id: 'loods', top: '#2b86ad', mid: '#93cbd0', hor: '#ffe2ad', sun: '#fff0c4', sunAt: [-1, .14, .55], sunR: .08, rays: .2, glow: 1, light: [.35, .6, .75], lt: '#fff0d6', sd: '#5c7b94', fog: .0062, cloud: 1, deep: '#0f5468', sea: '#1c7c8a', crest: '#fdeccb', shal: '#77c7bd', night: 0,
    pos: [13, 3, 18.5], look: [-3, 3.4, -1], rel: 1, fov: 42, sh: [.25, .16, .02, -.14], size: 32, m: { pos: [13, 3.4, 19] } },
  { id: 'overzicht', top: '#1b62ad', mid: '#7fbfe0', hor: '#cfe9ea', sun: '#fff6d8', sunAt: [-.8, .5, -.4], sunR: .05, rays: 0, glow: .3, light: [-.5, .75, .35], lt: '#fffaf0', sd: '#56769c', fog: .0009, cloud: 0, deep: '#0b5a8f', sea: '#1877ad', crest: '#d8f0f0', shal: '#66c2cd', night: 0,
    pos: [-292, 262, 196], look: [-318, 0, 14], fov: 40, sh: [-.17, 0, 0, -.19], size: 170, m: { pos: [-300, 450, 285], look: [-324, 0, 12] } },
  { id: 'canada', top: '#4c8fa8', mid: '#a9d3d6', hor: '#eef3e6', sun: '#fffbe6', sunAt: [.6, .35, -.8], sunR: .05, rays: 0, glow: .5, light: [-.6, .55, .5], lt: '#fbfbee', sd: '#4c7390', fog: .0024, cloud: .9, deep: '#0f4f66', sea: '#1a7285', crest: '#e6f4ee', shal: '#7cc3c0', night: 0,
    pos: [-258, 88, 78], look: [-285, 0, -20], fov: 40, sh: [-.17, .02, 0, -.17], size: 95, m: { pos: [-250, 128, 104], look: [-290, 0, -18] } },
  { id: 'vs', top: '#3288b8', mid: '#a5d3d2', hor: '#ffe9b0', sun: '#fff3c0', sunAt: [-.7, .3, -.7], sunR: .06, rays: .2, glow: .9, light: [.6, .55, .5], lt: '#fff4d6', sd: '#7a6f8c', fog: .002, cloud: .9, deep: '#0d5f86', sea: '#1b84a6', crest: '#f3f3dc', shal: '#7bcac6', night: 0,
    pos: [-298, 108, 148], look: [-309, 0, 30], fov: 42, sh: [-.17, .02, 0, -.17], size: 95, m: { pos: [-292, 138, 176], look: [-308, 0, 34] } },
  { id: 'mexico', top: '#e8563c', mid: '#f98f5a', hor: '#ffd88c', sun: '#fff0b8', sunAt: [-.35, .2, -1], sunR: .1, rays: .5, glow: 1, light: [-.65, .5, .45], lt: '#ffe9bf', sd: '#7c5578', fog: .0042, cloud: 0, deep: '#0c6f7c', sea: '#159a98', crest: '#ffe9bd', shal: '#8fdcc0', night: .1,
    pos: [-298, 46, 146], look: [-329, 0, 85], fov: 42, sh: [-.17, .02, 0, -.17], size: 75, m: { pos: [-292, 50, 160], look: [-330, 0, 84] } },
  { id: 'samen', top: '#141d3a', mid: '#5b2f45', hor: '#ff8f52', sun: '#ffd08a', sunAt: [-.8, .13, -.62], sunR: .2, rays: .35, glow: 1, light: [.7, .5, .55], lt: '#ffc99a', sd: '#3a3d62', fog: .0062, cloud: 0, deep: '#0c1a30', sea: '#1c3852', crest: '#ffae72', shal: '#35596c', night: .8,
    pos: [17, 4.6, 15], look: [0, 3.2, 0], rel: 1, fov: 42, sh: [-.19, 0, .02, -.27], size: 24, m: { pos: [27, 6, 23] } },
  { id: 'aanbod', top: '#0a1226', mid: '#132544', hor: '#28506f', sun: '#fff0cc', sunAt: [-.9, .42, .3], sunR: .035, rays: 0, glow: .45, light: [.3, .8, .45], lt: '#a9bfe0', sd: '#2a3a63', fog: .008, cloud: .5, deep: '#081226', sea: '#122a46', crest: '#8fb4cc', shal: '#28506f', night: 1,
    pos: [34, 26, 30], look: [-4, 1, 0], rel: 1, fov: 44, sh: [0, .62, 0, .5], size: 34 },
  { id: 'aan-boord', top: '#101c3c', mid: '#2c4d74', hor: '#ffb074', sun: '#ffe3ae', sunAt: [-1, .14, .5], sunR: .2, rays: .4, glow: 1, light: [.7, .5, -.6], lt: '#ffd3a4', sd: '#3f466e', fog: .0062, cloud: 0, deep: '#0c1d38', sea: '#1b4160', crest: '#ffc48c', shal: '#35596c', night: 1,
    pos: [17, 1.4, -8.2], look: [0, 3.4, 0], rel: 1, fov: 42, sh: [-.2, .02, 0, -.27], size: 22, m: { pos: [29, 2.2, -12], sunR: .14 } }
];

/* vaarroute van het schip per hoofdstuk: x, z */
export const SAIL = [[-37, -1], [-46, 0], [-92, 4], [-118, 9], [-142, 10], [-226, 23], [-233, 25], [-233, 25], [-236, 40], [-300, 95], [-190, 56], [-176, 48], [-160, 40]];
export const HEAD = [1, 1, 1, 1, 1, 1.04, 1.04, 1.04, 1.45, 1.12, 2, 2, 2].map(v => v * Math.PI);
export const ROUTES = {
  can: [[-150, 10], [-176, 6], [-200, -2], [-215, -5], [-221.5, -8]],
  usa: [[-150, 10], [-182, 17], [-214, 25], [-236, 23], [-246, 17.5]],
  mex: [[-150, 10], [-190, 34], [-224, 62], [-246, 82], [-262, 92], [-284, 88], [-303, 95], [-315, 104.5]],
  nl: [[-3, 2], [-50, 3], [-100, 8], [-150, 10]]
};
