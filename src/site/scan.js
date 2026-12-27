/* De voorbeeldscan: wat een klant met een Kansenscan krijgt. Teksten: [Nederlands, Engels, Spaans].
   Het bedrijf is verzonnen; de feiten zijn echt en geraadpleegd op 27 december 2026. Nalopen rond:
   januari 2027 (werkweek Mexico van kracht, hoorzitting VS op 25 januari), februari (versnelde aftrek) en na het volgende PMMI-rapport.
   De bouwstap zet dit scherm als html in /demo/; in de browser maakt demo.js er met dezelfde functie een werkend scherm van. */
import { COPY as C, LANGS } from './copy.js';

const BRON = {
  mx: { naam: ['PMMI, verpakkingsmachines Mexico 2026', 'PMMI, packaging machinery Mexico 2026', 'PMMI, maquinaria de envasado México 2026'], url: 'https://pmmi-fonteva.s3.amazonaws.com/2026%20Mexico%20Packaging%20Machinery%20Market_ES.pdf' },
  week: { naam: ['Expansión, kortere werkweek', 'Expansión, shorter working week', 'Expansión, reducción de la jornada'], url: 'https://politica.expansion.mx/mexico/2026/03/04/jornada-laboral-40-horas-publicada-dof-entra-en-vigor' },
  aftrek: { naam: ['Mi Auditor, versnelde aftrek', 'Mi Auditor, accelerated deduction', 'Mi Auditor, deducción inmediata'], url: 'https://miauditor.mx/novedades/reforma-fiscal-2027/deduccion-inmediata-plan-mexico/' },
  huapaq: { naam: ['Huapaq, herkomst van de invoer', 'Huapaq, origin of imports', 'Huapaq, origen de las importaciones'], url: 'https://huapaq.mx/en/2026/06/30/maquinaria-italiana-mexico-empaque-pmmi-2026/' },
  ca: { naam: ['PMMI, markt in Canada', 'PMMI, Canadian market', 'PMMI, mercado canadiense'], url: 'https://www.pmmi.org/news/pmmis-2026-state-of-the-industry-report-reveals-a-packaging-machinery-market-driven-by-flexibility-automation-and-new-north-american-opportunities' },
  caAftrek: { naam: ['RN Canada, aftrek van machines', 'RN Canada, deduction for machinery', 'RN Canada, deducción de maquinaria'], url: 'https://rncanada.ca/blog/productivity-mega-deduction-immediate-expensing-2026' },
  keuring: { naam: ['ESAFE, keuring ter plaatse', 'ESAFE, field evaluation', 'ESAFE, evaluación en sitio'], url: 'https://www.esafe.org/en/field-evaluation/' },
  us: { naam: ['PMMI, markt in de VS', 'PMMI, US market', 'PMMI, mercado de EE. UU.'], url: 'https://pmmi-fonteva.s3.amazonaws.com/2026%20State%20of%20the%20Industry.pdf' },
  voorstel: { naam: ['Federal Register, voorstel 15%', 'Federal Register, 15% proposal', 'Federal Register, propuesta de 15%'], url: 'https://regulations.justia.com/regulations/fedreg/2026/12/03/2026-24543.html' }
};
export const SCAN = {
  lab: ['Voorbeeld van een Kansenscan', 'Example of an Opportunity Scan', 'Ejemplo de un Estudio de oportunidades'],
  h: ['Begin met Mexico, bereid Canada voor en wacht met de VS.', 'Start with Mexico, prepare for Canada and hold off on the US.', 'Empezar por México, preparar Canadá y esperar con Estados Unidos.'],
  kort: ['Voorbeeld: een maker van verpakkingsmachines', 'Example: a packaging machinery maker', 'Ejemplo: maquinaria de envasado'],
  vraag: ['In welk land in Noord-Amerika beginnen we, en is dit het goede moment?', 'Which North American country do we start in, and is this the right time?', '¿En qué país de Norteamérica empezamos y es este el momento adecuado?'],
  bedrijf: ['Een Nederlandse maker van verpakkingsmachines voor voedingsproducenten, met 60 medewerkers en klanten in Nederland, België en Duitsland. Het budget is maximaal € 100.000 in twee jaar.', 'A Dutch maker of packaging machines for food producers, with 60 employees and customers in the Netherlands, Belgium and Germany. The budget is a maximum of €100,000 over two years.', 'Un fabricante neerlandés de máquinas de envasado para productores de alimentos, con 60 empleados y clientes en Países Bajos, Bélgica y Alemania. El presupuesto es de €100,000 como máximo en dos años.'],
  chip: ['Voorbeeld', 'Example', 'Ejemplo'],
  eerlijk: ['Het bedrijf is verzonnen, de feiten en bronnen zijn echt. Geraadpleegd op 27 december 2026.', 'The company is fictional, the facts and sources are real. Checked on 27 December 2026.', 'La empresa es ficticia; los datos y las fuentes son reales. Consultados el 27 de diciembre de 2026.'],
  /* oordeel = plaats in C.oord: nu starten, voorbereiden, volgen, niet doen */
  landen: [
    { c: 'mex', oordeel: 0, zeker: ['Redelijk zeker', 'Fairly certain', 'Certeza razonable'],
      kern: ['De invoer van verpakkingsmachines groeide in 2025 met 18%, naar $ 1,27 miljard. Nieuw beleid maakt automatisering vanaf januari aantrekkelijker.', 'Imports of packaging machinery grew by 18% in 2025, to $1.27 billion. From January, new policy makes automation more attractive.', 'Las importaciones de maquinaria de envasado crecieron 18% en 2025, hasta 1,270 millones de dólares. Desde enero, las nuevas políticas hacen más atractiva la automatización.'],
      punten: [
        ['De werkweek gaat op 1 januari 2027 van 48 naar 46 uur, en in stappen naar 40 uur in 2030, zonder lager loon.', 'On 1 January 2027 the working week drops from 48 to 46 hours, and step by step to 40 hours in 2030, without lower pay.', 'El 1 de enero de 2027 la jornada semanal baja de 48 a 46 horas, y de forma gradual a 40 horas en 2030, sin reducción de salario.'],
        ['Kopers kunnen nieuwe machines vanaf 2027 versneld aftrekken, als hun investeringsproject wordt goedgekeurd.', 'From 2027 buyers can deduct new machines faster, if their investment project is approved.', 'A partir de 2027, los compradores pueden deducir máquinas nuevas de forma acelerada si se aprueba su proyecto de inversión.'],
        ['Duitsland en Italië leveren samen 54% van de invoerwaarde. Je wint daar op service ter plaatse, niet op merk of prijs.', 'Germany and Italy together supply 54% of import value. You win there on local service, not on brand or price.', 'Alemania e Italia suman 54% del valor importado. Ahí se gana con servicio local, no con marca ni precio.']],
      bronnen: ['mx', 'week', 'aftrek', 'huapaq'] },
    { c: 'can', oordeel: 1, zeker: ['Redelijk zeker', 'Fairly certain', 'Certeza razonable'],
      kern: ['Goede voorwaarden, maar een kleinere markt van $ 504 miljoen aan invoer en een eigen keuring.', 'Good conditions, but a smaller market with $504 million in imports and its own inspection.', 'Buenas condiciones, pero un mercado más pequeño, con 504 millones de dólares en importaciones, y una inspección propia.'],
      punten: [
        ['Kopers mogen productiemachines in het eerste jaar volledig aftrekken.', 'Buyers may deduct production machinery in full in the first year.', 'Los compradores pueden deducir por completo la maquinaria de producción en el primer año.'],
        ['Elektrische apparatuur moet ter plaatse gekeurd zijn voordat die in gebruik gaat. Vraag nu alvast een prijs op.', 'Electrical equipment must be inspected on site before it is used. Ask for a quote now.', 'Los equipos eléctricos deben inspeccionarse en el sitio antes de ponerse en uso. Conviene pedir ya una cotización.']],
      bronnen: ['ca', 'caAftrek', 'keuring'] },
    { c: 'usa', oordeel: 2, zeker: ['Weinig zekerheid', 'Low certainty', 'Poca certeza'],
      kern: ['De grootste markt, met $ 3,8 miljard aan invoer, maar het invoerrecht kan binnen enkele maanden veranderen.', 'The largest market, with $3.8 billion in imports, but the import duty may change within months.', 'El mercado más grande, con 3,800 millones de dólares en importaciones, pero el arancel puede cambiar en pocos meses.'],
      punten: [
        ['De Amerikaanse regering stelt 15% invoerrecht voor op veel EU-producten. De hoorzitting begint op 25 januari 2027.', 'The US government proposes a 15% import duty on many EU products. The hearing starts on 25 January 2027.', 'El gobierno de Estados Unidos propone un arancel de 15% a muchos productos de la UE. La audiencia comienza el 25 de enero de 2027.'],
        ['Op een machine van € 300.000 is dat € 45.000. Amerikaanse fabrikanten betalen dat niet.', 'On a €300,000 machine that is €45,000. US manufacturers do not pay it.', 'En una máquina de €300,000 son €45,000. Los fabricantes estadounidenses no lo pagan.'],
        ['Beantwoord aanvragen wel, maar investeer nog niet.', 'Do answer enquiries, but do not invest yet.', 'Conviene responder a las solicitudes, pero todavía no invertir.']],
      bronnen: ['us', 'voorstel'] }
  ],
  stapH: ['Eerste stap', 'First step', 'Primer paso'],
  stap: ['Zoek een servicepartner in Mexico voordat je de eerste machine aanbiedt.', 'Find a service partner in Mexico before you offer the first machine.', 'Buscar un socio de servicio en México antes de ofrecer la primera máquina.'],
  grens: ['Geef tot en met vakbeurs EXPO PACK in juni 2027 maximaal € 15.000 uit. Beslis dan of je doorgaat.', 'Spend no more than €15,000 up to and including the EXPO PACK trade fair in June 2027. Then decide whether to continue.', 'Gastar como máximo €15,000 hasta la feria EXPO PACK de junio de 2027, inclusive. Después, decidir si se continúa.'],
  dosH: ['Het koersdossier', 'The decision file', 'El expediente de decisión'],
  dosP: ['Het oordeel over Mexico rust op zes aannames. Klopt er één niet meer, dan bekijken we het opnieuw.', 'The verdict on Mexico rests on six assumptions. If one no longer holds, we review it.', 'La conclusión sobre México se apoya en seis supuestos. Si uno deja de cumplirse, la revisamos.'],
  als: ['Verandert als', 'Changes if', 'Cambia si'], kijk: ['Opnieuw bekijken', 'Review', 'Revisar'],
  /* aanname, stand, wat het oordeel verandert, wanneer opnieuw bekijken */
  dossier: [
    [['De vraag blijft groeien', 'Demand keeps growing', 'La demanda sigue creciendo'], ['Onderbouwd', 'Supported', 'Con sustento'], ['de invoer over 2026 lager is dan in 2025', 'imports in 2026 are lower than in 2025', 'las importaciones de 2026 son menores que las de 2025'], ['bij het volgende marktrapport', 'when the next market report is published', 'con el próximo informe de mercado']],
    [['De werkweek gaat omlaag', 'The working week gets shorter', 'La jornada laboral se reduce'], ['Besloten', 'Decided', 'Aprobado'], ['de invoering wordt uitgesteld', 'the introduction is postponed', 'se aplaza la entrada en vigor'], ['januari 2027', 'January 2027', 'enero de 2027']],
    [['De versnelde aftrek is bruikbaar', 'The faster deduction is usable', 'La deducción acelerada es aprovechable'], ['Deels bevestigd', 'Partly confirmed', 'Confirmado en parte'], ['het budget op is of kopers worden afgewezen', 'the budget runs out or buyers are rejected', 'se agota el presupuesto o se rechaza a los compradores'], ['februari 2027', 'February 2027', 'febrero de 2027']],
    [['Invoerrecht en normen zijn werkbaar', 'Duty and standards are workable', 'El arancel y las normas son viables'], ['Nog uitzoeken', 'To be checked', 'Por verificar'], ['de douaneagent een hoog tarief of zware keuring meldt', 'the customs broker reports a high tariff or heavy inspection', 'el agente aduanal informa de un arancel alto o de una inspección exigente'], ['februari 2027', 'February 2027', 'febrero de 2027']],
    [['Er is een geschikte servicepartner', 'There is a suitable service partner', 'Hay un socio de servicio adecuado'], ['Nog uitzoeken', 'To be checked', 'Por verificar'], ['drie gesprekken niets opleveren', 'three conversations lead nowhere', 'tres conversaciones no dan resultado'], ['april 2027', 'April 2027', 'abril de 2027']],
    [['Het akkoord tussen Mexico, de VS en Canada blijft', 'The Mexico, US and Canada agreement stays', 'El T-MEC se mantiene'], ['Van kracht', 'In force', 'Vigente'], ['een land zijn vertrek aankondigt', 'a country announces its withdrawal', 'un país anuncia su salida'], ['na de herziening in 2027', 'after the 2027 review', 'después de la revisión de 2027']]
  ],
  seinK: ['Bewaking, in ontwikkeling', 'Monitoring, in development', 'Seguimiento, en desarrollo'],
  seinH: ['Zo blijft het besluit actueel', 'How the decision stays up to date', 'Así se mantiene al día la decisión'],
  seinP: ['Verandert er iets dat het besluit raakt, dan hoor je wat het betekent. Bijvoorbeeld:', 'If something changes that affects the decision, you hear what it means. For example:', 'Si cambia algo que afecta la decisión, le explicamos qué significa. Por ejemplo:'],
  seinLab: ['Voorbeeld van een signaal', 'Example of an update', 'Ejemplo de un aviso'],
  sein: ['Vanaf 1 januari 2027 geldt in Mexico een werkweek van maximaal 46 uur.', 'From 1 January 2027 the maximum working week in Mexico is 46 hours.', 'Desde el 1 de enero de 2027, la jornada máxima en México es de 46 horas semanales.'],
  seinR: [
    [['Wat betekent dit', 'What it means', 'Qué significa'], ['Kopers houden ongeveer 4% minder uren over, bij gelijk loon. Automatiseren loont eerder.', 'Buyers have about 4% fewer hours for the same pay. Automation pays off sooner.', 'Los compradores tienen cerca de 4% menos horas con el mismo salario. Automatizar conviene antes.']],
    [['Het oordeel', 'The verdict', 'La conclusión'], ['Blijft “nu starten”.', 'Stays “start now”.', 'Se mantiene en “empezar ya”.']],
    [['Doe dit', 'Do this', 'Qué hacer'], ['Zet in elke offerte de terugverdientijd bij 46 en bij 40 uur.', 'Show the payback time at 46 and at 40 hours in every quote.', 'Incluir en cada cotización el plazo de recuperación con 46 y con 40 horas.']]
  ],
  gatH: ['Wat we nog niet weten', 'What we do not know yet', 'Lo que aún no sabemos'],
  gat: [
    ['Of kopers een onbekend Nederlands merk overwegen. Dat blijkt pas uit gesprekken.', 'Whether buyers will consider an unknown Dutch brand. Only conversations will show.', 'Si los compradores considerarían una marca neerlandesa desconocida. Eso solo se sabrá al hablar con ellos.'],
    ['Hoe lang een aanvraag voor de versnelde aftrek duurt.', 'How long an application for the faster deduction takes.', 'Cuánto tarda una solicitud para la deducción acelerada.']
  ],
  diepH: ['Verder de diepte in', 'Going deeper', 'Para profundizar'],
  diepP: ['Is het land gekozen, dan zoekt de Handelsassistent de eisen, het invoerrecht en de eerste stappen uit. Ook die is in ontwikkeling. Bekijk alvast het koersplan bij deze scan.', 'Once the country is chosen, the Trade Assistant works out the requirements, the import duty and the first steps. It is in development too. Take a look at the market plan that goes with this scan.', 'Una vez elegido el país, el Asistente de Comercio averigua los requisitos, el arancel y los primeros pasos. También está en desarrollo. Vea el plan de ruta que acompaña a este estudio.'],
  diepB: ['Koersplan voor Mexico', 'Market plan for Mexico', 'Plan de ruta para México'], alle: ['Alle koersplannen', 'All market plans', 'Todos los planes de ruta'],
  eigenH: ['Zo’n oordeel voor jouw situatie?', 'A verdict like this for your situation?', '¿Un análisis así para su situación?'],
  eigenP: ['De Kansenscan kost € 1.250, exclusief btw, en is binnen 10 werkdagen klaar. Dit voorbeeld gaat over een bedrijf uit Nederland. We doen het ook andersom, voor wie naar Nederland wil, en voor kennisinstellingen.', 'The Opportunity Scan costs €1,250, excluding VAT, and is ready within 10 business days. This example is about a Dutch company. We also do it the other way round, for those looking at the Netherlands, and for research and education institutions.', 'El Estudio de oportunidades cuesta €1,250, más IVA, y está listo en 10 días hábiles. Este ejemplo trata de una empresa neerlandesa. También lo hacemos en sentido inverso, para quien quiere llegar a Países Bajos, y para instituciones académicas y de investigación.'],
  voet: ['Voorbeeld, geen juridisch, fiscaal of douaneadvies. Het oordeel is een inschatting van Buuren.AI. Voor dit voorbeeld is niet met kopers of partners gesproken. De Mexicaanse aftrek is via vakmedia gelezen.', 'Example, not legal, tax or customs advice. The verdict is an assessment by Buuren.AI. No buyers or partners were consulted for this example. The Mexican deduction was checked through trade media.', 'Ejemplo; no es asesoría legal, fiscal ni aduanera. La conclusión es una valoración de Buuren.AI. Para este ejemplo no se consultó a compradores ni socios. La deducción mexicana se consultó en medios especializados.'],
  bronnen: BRON
};

/* oordeel met een schaal van vier, als een signaalsterkte: vol is nu starten, één streepje is niet doen */
const oordeel = (L, i) => `<em><i class="maat" aria-hidden="true">${C.oord.map((_, j) => `<i${j < C.oord.length - i ? ' class="aan"' : ''}></i>`).join('')}</i>${C.oord[i][L]}</em>`;
export const verdictOf = (L, c) => C.oord[SCAN.landen.find(x => x.c === c).oordeel][L];
/* de korte versie op de homepage */
export const landRows = L => `<ul class="rij">${SCAN.landen.map(x => `<li class="${x.c}"><b>${C.countries[x.c][L]}</b>${oordeel(L, x.oordeel)}</li>`).join('')}</ul>`;
export const signal = L => `<p class="lab">${SCAN.seinLab[L]}</p><p class="q">${SCAN.sein[L]}</p><dl>${SCAN.seinR.map(([a, b]) => `<div><dt>${a[L]}</dt><dd>${b[L]}</dd></div>`).join('')}</dl>`;

export function scan(L, h = 'h2') {
  const t = a => a[L].replace(/([€$]) /g, '$1\u00a0'), S = SCAN, { root } = LANGS[L];
  const src = k => `<p class="bron">${t(k.length > 1 ? C.demo.srcs : C.demo.src)}: ${k.map(x => `<a href="${BRON[x].url}" target="_blank" rel="noopener">${t(BRON[x].naam)}</a>`).join(', ')}</p>`;
  const ask = (k, cls, label) => `<a class="btn ${cls}" href="${root}#aan-boord" data-int="${k}">${t(label)}</a>`;
  return `<div class="phead"><p class="lab">${t(S.lab)}</p><${h}>${t(S.h)}</${h}><p class="pq">${t(S.bedrijf)}</p><p class="meta"><b>${t(S.chip)}</b> ${t(S.eerlijk)}</p></div>`
    + `<div class="oord">${S.landen.map(x => `<section class="${x.c}" data-land="${x.c}"><div class="top"><h3>${t(C.countries[x.c])}</h3>${oordeel(L, x.oordeel)}</div><p class="kern">${t(x.kern)}</p><ul>${x.punten.map(p => `<li>${t(p)}</li>`).join('')}</ul><p class="zeker">${t(x.zeker)}</p>${src(x.bronnen)}</section>`).join('')}</div>`
    + `<div class="besluit"><h3>${t(S.stapH)}</h3><p>${t(S.stap)}</p><p class="why">${t(S.grens)}</p></div>`
    + `<div class="dos"><h3>${t(S.dosH)}</h3><p>${t(S.dosP)}</p><ol>${S.dossier.map(([a, b, c, d]) => `<li><div><b>${t(a)}</b><em>${t(b)}</em></div><p>${t(S.als)} ${t(c)}. ${t(S.kijk)}: ${t(d)}.</p></li>`).join('')}</ol></div>`
    + `<div class="sein"><p class="k">${t(S.seinK)}</p><h3>${t(S.seinH)}</h3><p>${t(S.seinP)}</p><div class="qa">${signal(L)}</div></div>`
    + `<div class="gat"><h3>${t(S.gatH)}</h3><ul>${S.gat.map(x => `<li>${t(x)}</li>`).join('')}</ul></div>`
    + `<div class="diep"><h3>${t(S.diepH)}</h3><p>${t(S.diepP)}</p><div class="acts"><a class="btn line" href="${root}demo/?c=mex&amp;s=industry&amp;d=out&amp;v=plan" data-plan="mex,industry,out">${t(S.diepB)}</a><a class="btn line" href="${root}demo/?c=mex&amp;s=industry&amp;d=out" data-demo="plannen">${t(S.alle)}</a></div></div>`
    + `<div class="own"><h3>${t(S.eigenH)}</h3><p>${t(S.eigenP)}</p></div><p class="foot">${t(S.voet)}</p>`
    + `<div class="tools">${ask('call', 'line', C.free)}${ask('scan', 'main', C.offers[1].go)}</div>`;
}
