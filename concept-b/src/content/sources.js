import { BRON as S } from './scan.js';
import { BRON as P } from './plans.js';
/* de bronnen die op de pagina's zelf staan */
export const SRC = {
  ...S, eumx: P.find(x => x.url.includes('eu-mexico-global')), ceta: P.find(x => x.url.includes('eu-canada-comprehensive')), sat: P.find(x => x.url.includes('sat.gob.mx')), cbam: P.find(x => x.url.includes('eur-lex.europa.eu') && x.url.includes('202502083')),
  gazette: P.find(x => x.url.includes('gazette.gc.ca')), statcan: P.find(x => x.url.includes('statcan')), semicon: P.find(x => x.url.includes('Mission%20Booklet'))
};
