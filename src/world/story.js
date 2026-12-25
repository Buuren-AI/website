/* Het scenario van de zeebeelden: licht, kleur, camera en schip per hoofdstuk. Daarna neemt de wereldbol het over (globe.js).
   pos/look met rel:1 zijn ten opzichte van het schip.
   sh = [verschuiving desktop x,y, mobiel x,y] van het beeld als deel van het scherm (ruimte voor tekst). */
export const CH = [
  { id: 'start', top: '#8ea3ba', mid: '#c0ccd7', hor: '#f0ece5', sun: '#fff5e4', sunAt: [1, .19, -.36], glow: .9, light: [-.75, .55, .5], lt: '#fffaf2', sd: '#7d8da3', fog: .0066, cloud: 0, deep: '#29425f', sea: '#6b86a0', crest: '#f4f6f6', shal: '#9fb3bf', night: 0,
    pos: [-22.7, 1.9, 9.3], look: [0, 3.5, .3], rel: 1, fov: 38, sh: [-.225, .02, .03, .06], size: 20, m: { pos: [-29.5, 2, 10] } },
  { id: 'mist', top: '#b4bfc9', mid: '#c8d0d6', hor: '#e2e6e8', sun: '#f3f4f3', sunAt: [-1, .25, .2], glow: .3, light: [-.5, .7, .4], lt: '#f4f6f6', sd: '#98a5b3', fog: .02, cloud: 0, deep: '#6f8294', sea: '#93a4b2', crest: '#eef1f2', shal: '#b0bec7', night: 0,
    pos: [26, 9.2, 9.9], look: [-20, 2.6, -1], rel: 1, fov: 42, sh: [.25, .06, .04, -.2], size: 32, m: { pos: [37.2, 11.9, 11.2], look: [-20, 2.6, 1.5] } },
  { id: 'licht', top: '#101a30', mid: '#25375a', hor: '#8093ab', sun: '#e6dccb', sunAt: [-1, .04, -.75], glow: .8, light: [-.6, .5, .55], lt: '#c9d3e0', sd: '#3a4966', fog: .0056, cloud: 0, deep: '#101b30', sea: '#2b4060', crest: '#c6d0db', shal: '#4d6480', night: .85,
    pos: [-97, 4.6, 34], look: [-131, 5.6, -3], fov: 42, sh: [.25, .17, .02, -.13], size: 40, m: { pos: [-108, 5, 33] } },
  { id: 'ter-plaatse', top: '#93a9be', mid: '#c3cfd9', hor: '#eeebe5', sun: '#fff6e6', sunAt: [-1, .2, .55], glow: .8, light: [.35, .6, .75], lt: '#fffaf2', sd: '#7c8ca1', fog: .0064, cloud: 0, deep: '#2f4a66', sea: '#7189a1', crest: '#f4f6f6', shal: '#a5b7c2', night: 0,
    pos: [17.1, 3.4, 24.2], look: [-3, 3.4, -1], rel: 1, fov: 42, sh: [.25, .16, .02, -.14], size: 32, m: { pos: [17.1, 3.9, 25] } }
];
/* vaarroute van het schip per hoofdstuk: x, z en koers */
export const SAIL = [[-37, -1], [-92, 4], [-118, 9], [-226, 23]];
export const HEAD = [1, 1, 1, 1.04].map(v => v * Math.PI);
