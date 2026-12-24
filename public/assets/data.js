/* Inhoud van de mini-demo. Elke tekst is [Nederlands, Engels].
   Vooraf opgestelde voorbeelden, geen live AI. Bij elk feit hoort een bron (SRC).
   Pas CHECKED aan zodra de bronnen opnieuw zijn gecontroleerd. */
window.BUUREN_DATA = (function () {
  var CHECKED = ['24 dec 2026', '24 Dec 2026'];

  var RVO = 'https://www.rvo.nl/onderwerpen/';
  var SRC = {
    euAgr: [['Europese Commissie, handelsakkoorden', 'European Commission, trade agreements'], 'https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/negotiations-and-agreements_en'],
    mercosur: [['Europese Commissie, EU-Mercosur', 'European Commission, EU-Mercosur'], 'https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/mercosur/eu-mercosur-agreement/factsheet-provisional-application-eu-mercosur-agreement-how-export-goods-and-services_en'],
    mxRat: [['The Poultry Site, 23 nov 2026', 'The Poultry Site, 23 Nov 2026'], 'https://www.thepoultrysite.com/news/2026/11/eu-expects-mexico-to-ratify-trade-deal-by-year-end'],
    kvkUs: [['KVK, zakendoen met de VS', 'KVK, doing business with the US'], 'https://www.kvk.nl/internationaal/zakendoen-met-de-vs-dit-moet-je-weten/'],
    douaneFr: [['Franse douane, 12 nov 2026', 'French Customs, 12 Nov 2026'], 'https://www.douane.gouv.fr/en/node/18584'],
    cbsLatam: [['CBS via RVO', 'Statistics Netherlands via RVO'], RVO + 'landen-en-gebieden/feiten-en-cijfers-zuid-amerika'],
    cbsUs: [['CBS, handel met de VS', 'Statistics Netherlands, US trade'], 'https://longreads.cbs.nl/nederland-in-cijfers-2025/hoeveel-goederenhandel-was-er-in-2024-tussen-nederland-en-de-vs'],
    mxLabel: [['trade.gov, etikettering Mexico', 'trade.gov, Mexico labelling'], 'https://www.trade.gov/country-commercial-guides/mexico-labelingmarking-requirements'],
    brCustoms: [['trade.gov, douane Brazilië', 'trade.gov, Brazil customs'], 'https://www.trade.gov/country-commercial-guides/brazil-customs-regulations'],
    fda: [['FDA, levensmiddelen importeren', 'FDA, importing food'], 'https://www.fda.gov/food/food-imports-exports/importing-food-products-united-states'],
    kvkFruit: [['KVK, groenten en fruit importeren', 'KVK, importing fruit and vegetables'], 'https://www.kvk.nl/internationaal/groenten-en-fruit-importeren/'],
    kvkMach: [['KVK, machines importeren', 'KVK, importing machinery'], 'https://www.kvk.nl/internationaal/machines-importeren/'],
    kvkImp: [['KVK, importeren van buiten de EU', 'KVK, importing from outside the EU'], 'https://www.kvk.nl/internationaal/zo-importeer-je-goederen-uit-landen-buiten-de-eu/'],
    kvkReq: [['KVK, producteisen', 'KVK, product requirements'], 'https://www.kvk.nl/internationaal/welke-producteisen-gelden-voor-mijn-importproduct/'],
    battery: [['Europese Commissie, batterijpaspoort', 'European Commission, battery passport'], 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/batteries_en'],
    a2m: [['Access2Markets', 'Access2Markets'], 'https://trade.ec.europa.eu/access-to-markets/en/content/free-trade-agreements'],
    own: [['Buuren.AI', 'Buuren.AI'], null],
    rvoMx: [['RVO, Mexico', 'RVO, Mexico'], RVO + 'landen-en-gebieden/mexico'],
    rvoMxH: [['RVO, marktrapport hightech Mexico', 'RVO, Mexico high-tech report'], RVO + 'internationale-sectorkansen/htsm/marktrapport-htsm-mexico'],
    mbn: [['Mexico Business News, 11 mrt 2026', 'Mexico Business News, 11 Mar 2026'], 'https://mexicobusiness.news/agribusiness/news/protected-agriculture-gains-momentum-mexico'],
    expansion: [['Expansión, 24 dec 2026', 'Expansión, 24 Dec 2026'], 'https://expansion.mx/empresas/2026/12/24/sener-asigna-proyectos-renovable-inversion-privada'],
    rvoUs: [['RVO, Verenigde Staten', 'RVO, United States'], RVO + 'landen-en-gebieden/verenigde-staten'],
    rvoBr: [['RVO, Brazilië', 'RVO, Brazil'], RVO + 'landen-en-gebieden/brazilie'],
    rvoBrI: [['RVO, irrigatie en drainage Brazilië', 'RVO, irrigation and drainage Brazil'], RVO + 'internationale-sectorkansen/agrifood/marktrapport-irrigatie-en-drainage'],
    esn: [['Energy-Storage.news, 8 dec 2026', 'Energy-Storage.news, 8 Dec 2026'], 'https://www.energy-storage.news/brazils-government-awards-3gw-of-battery-storage-power-in-first-ever-auctions/'],
    brHealth: [['trade.gov, zorgmarkt Brazilië', 'trade.gov, Brazil healthcare'], 'https://trade.gov/country-commercial-guides/brazil-healthcare'],
    caCea: [['Agriculture and Agri-Food Canada', 'Agriculture and Agri-Food Canada'], 'https://agriculture.canada.ca/en/programs/controlled-environment-agriculture-growth-pathway'],
    rvoCa: [['RVO, Canada', 'RVO, Canada'], RVO + 'landen-en-gebieden/canada'],
    rvoCo: [['RVO, Colombia', 'RVO, Colombia'], RVO + 'landen-en-gebieden/colombia'],
    rvoCoW: [['RVO, watertechnologie Cartagena', 'RVO, water technology Cartagena'], RVO + 'internationale-sectorkansen/water-maritiem/colombia-cartagena-watertechnologie'],
    rvoCl: [['RVO, Chili', 'RVO, Chile'], RVO + 'landen-en-gebieden/chili'],
    rvoAr: [['RVO, Argentinië', 'RVO, Argentina'], RVO + 'landen-en-gebieden/argentinie'],
    rvoLac: [['RVO, Business Dialogue Latijns-Amerika', 'RVO, Latin America Business Dialogue'], RVO + 'landen-en-gebieden/zuid-amerika/ondernemers-ontdekken-groeiende-kansen-latijns-amerika']
  };

  var SECTORS = {
    agri: ['Landbouw en voedsel', 'Agriculture and food'],
    energy: ['Energie', 'Energy'],
    industry: ['Industrie', 'Industry'],
    trade: ['Handel en logistiek', 'Trade and logistics'],
    water: ['Water en klimaat', 'Water and climate'],
    health: ['Gezondheid en life sciences', 'Health and life sciences'],
    tech: ['Technologie', 'Technology']
  };

  /* id: [nl, en, regio, akkoord, breedte, lengte] ; id = ISO-landnummer in de kaart */
  var COUNTRIES = {
    '124': ['Canada', 'Canada', 'n', 'ceta', 57, -100],
    '840': ['de Verenigde Staten', 'the United States', 'n', 'us', 39, -98],
    '484': ['Mexico', 'Mexico', 'n', 'mx', 23.5, -102],
    '320': ['Guatemala', 'Guatemala', 'c', 'ca', 15.6, -90.3],
    '084': ['Belize', 'Belize', 'c', 'cf', 17.2, -88.6],
    '222': ['El Salvador', 'El Salvador', 'c', 'ca', 13.8, -88.9],
    '340': ['Honduras', 'Honduras', 'c', 'ca', 14.8, -86.6],
    '558': ['Nicaragua', 'Nicaragua', 'c', 'ca', 12.9, -85],
    '188': ['Costa Rica', 'Costa Rica', 'c', 'ca', 10, -84.2],
    '591': ['Panama', 'Panama', 'c', 'ca', 8.5, -80.1],
    '192': ['Cuba', 'Cuba', 'c', 'none', 21.6, -79],
    '332': ['Haïti', 'Haiti', 'c', 'ht', 19, -72.6],
    '214': ['de Dominicaanse Republiek', 'the Dominican Republic', 'c', 'cf', 18.9, -70.5],
    '388': ['Jamaica', 'Jamaica', 'c', 'cf', 18.1, -77.3],
    '044': ['de Bahama’s', 'the Bahamas', 'c', 'cf', 24.5, -77.8],
    '028': ['Antigua en Barbuda', 'Antigua and Barbuda', 'c', 'cf', 17.1, -61.8],
    '052': ['Barbados', 'Barbados', 'c', 'cf', 13.2, -59.55],
    '212': ['Dominica', 'Dominica', 'c', 'cf', 15.4, -61.35],
    '308': ['Grenada', 'Grenada', 'c', 'cf', 12.1, -61.7],
    '659': ['Saint Kitts en Nevis', 'Saint Kitts and Nevis', 'c', 'cf', 17.3, -62.75],
    '662': ['Saint Lucia', 'Saint Lucia', 'c', 'cf', 13.9, -60.97],
    '670': ['Saint Vincent en de Grenadines', 'Saint Vincent and the Grenadines', 'c', 'cf', 13.2, -61.2],
    '780': ['Trinidad en Tobago', 'Trinidad and Tobago', 'c', 'cf', 10.4, -61.3],
    '170': ['Colombia', 'Colombia', 's', 'and', 4, -73],
    '862': ['Venezuela', 'Venezuela', 's', 'none', 7, -66],
    '328': ['Guyana', 'Guyana', 's', 'cf', 5, -59],
    '740': ['Suriname', 'Suriname', 's', 'cf', 4, -56],
    '218': ['Ecuador', 'Ecuador', 's', 'and', -1.5, -78.3],
    '604': ['Peru', 'Peru', 's', 'and', -9.5, -75],
    '068': ['Bolivia', 'Bolivia', 's', 'none', -17, -64.5],
    '076': ['Brazilië', 'Brazil', 's', 'ms', -10.5, -53],
    '600': ['Paraguay', 'Paraguay', 's', 'ms', -23.3, -58.3],
    '858': ['Uruguay', 'Uruguay', 's', 'ms', -32.8, -56],
    '032': ['Argentinië', 'Argentina', 's', 'ms', -35, -65.5],
    '152': ['Chili', 'Chile', 's', 'cl', -31, -71]
  };

  /* Handelsafspraken: { t: kop, w: label, out: tekst, in: tekst, s: bronnen } */
  var MS_IN = ['Het handelsakkoord tussen de EU en Mercosur wordt sinds 1 mei 2026 voorlopig toegepast. Voor een deel van de landbouwproducten, zoals rundvlees en pluimvee, gelden quota.', 'The EU-Mercosur trade agreement has been provisionally applied since 1 May 2026. Quotas apply to some agricultural products, such as beef and poultry.'];
  function std(naam, sinds) {
    var t = ['Het ' + naam[0] + ' geldt sinds ' + sinds + '. Het lagere tarief krijg je alleen als het product aan de oorsprongsregels voldoet en je dat kunt aantonen.',
      'The ' + naam[1] + ' has applied since ' + sinds + '. The lower tariff is only available if the product meets the rules of origin and you can prove it.'];
    return { t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['Sinds ' + sinds, 'Since ' + sinds], out: t, in: t, s: ['euAgr'] };
  }
  var AGREEMENTS = {
    ceta: std(['handelsakkoord tussen de EU en Canada (CETA)', 'EU-Canada trade agreement (CETA)'], '2017'),
    ca: std(['associatieakkoord tussen de EU en Centraal-Amerika', 'EU-Central America association agreement'], '2013'),
    and: std(['handelsakkoord tussen de EU en Colombia, Ecuador en Peru', 'EU trade agreement with Colombia, Ecuador and Peru'], '2013'),
    cf: std(['economisch partnerschapsakkoord tussen de EU en de Caribische landen (CARIFORUM)', 'economic partnership agreement between the EU and the Caribbean states (CARIFORUM)'], '2008'),
    cl: std(['vernieuwde handelsakkoord tussen de EU en Chili', 'updated EU-Chile trade agreement'], '2025'),
    mx: {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['In beweging', 'Changing'],
      out: ['Nu geldt het akkoord tussen de EU en Mexico uit 2000. Het vernieuwde akkoord is door de EU geratificeerd en wacht nog op de Mexicaanse Senaat. Reken je plan daarom met beide situaties door.', 'The EU-Mexico agreement from 2000 applies today. The EU has ratified the updated agreement, which still awaits the Mexican Senate. Run the numbers for both situations.'],
      in: ['Nu geldt het akkoord tussen de EU en Mexico uit 2000. Het vernieuwde akkoord is door de EU geratificeerd en wacht nog op de Mexicaanse Senaat. Tot die tijd gelden de huidige tarieven en oorsprongsregels.', 'The EU-Mexico agreement from 2000 applies today. The EU has ratified the updated agreement, which still awaits the Mexican Senate. Until then, current tariffs and rules of origin apply.'],
      s: ['euAgr', 'mxRat']
    },
    us: {
      t: ['Heffingen', 'Tariffs'], w: ['Sinds juli 2026', 'Since July 2026'],
      out: ['Voor de meeste producten uit de EU geldt sinds 24 juli 2026 een Amerikaanse heffing van 10%. Voor onder meer staal, aluminium, koper en bepaalde geneesmiddelen gelden andere tarieven. Er is geen handelsakkoord dat deze heffingen wegneemt.', 'Most EU products have faced a 10% US tariff since 24 July 2026. Different rates apply to steel, aluminium, copper and certain medicines, among others. No trade agreement removes these tariffs.'],
      in: ['De EU rekent sinds 1 juli 2026 geen invoerrechten meer voor een lijst Amerikaanse producten. Of jouw product erop staat, hangt af van de goederencode. De importeur moet de Amerikaanse oorsprong kunnen aantonen.', 'Since 1 July 2026 the EU has charged no import duty on a list of US products. Whether yours is on it depends on the commodity code. The importer must be able to prove US origin.'],
      s: ['kvkUs', 'douaneFr'], sOut: ['kvkUs'], sIn: ['douaneFr']
    },
    ms: {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['Sinds 1 mei 2026', 'Since 1 May 2026'],
      out: ['Het handelsakkoord tussen de EU en Mercosur wordt sinds 1 mei 2026 voorlopig toegepast. Invoerrechten dalen stapsgewijs. Om de oorsprong zelf te verklaren kan een registratie als exporteur nodig zijn.', 'The EU-Mercosur trade agreement has been provisionally applied since 1 May 2026. Import duties fall step by step. You may need exporter registration to declare origin yourself.'],
      in: MS_IN, s: ['mercosur'], sIn: ['euAgr']
    },
    ht: {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['Niet geratificeerd', 'Not ratified'],
      out: ['Haïti heeft het akkoord tussen de EU en de Caribische landen ondertekend, maar niet geratificeerd. Ga er dus niet van uit dat het voordeeltarief geldt.', 'Haiti has signed the agreement between the EU and the Caribbean states but has not ratified it. Do not assume the preferential tariff applies.'],
      in: ['Haïti heeft het akkoord tussen de EU en de Caribische landen ondertekend, maar niet geratificeerd. Controleer per product welk tarief de EU rekent.', 'Haiti has signed the agreement between the EU and the Caribbean states but has not ratified it. Check which EU tariff applies per product.'],
      s: ['euAgr']
    },
    none: {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['Geen akkoord', 'No agreement'],
      out: ['De Europese Commissie vermeldt voor dit land geen handelsakkoord dat nu wordt toegepast. Reken met het gewone tarief en controleer vooraf of er sancties of beperkingen gelden.', 'The European Commission lists no trade agreement currently applied with this country. Assume the standard tariff and check in advance for sanctions or restrictions.'],
      in: ['De Europese Commissie vermeldt voor dit land geen handelsakkoord dat nu wordt toegepast. Controleer per product het tarief en ga na of er sancties of beperkingen gelden.', 'The European Commission lists no trade agreement currently applied with this country. Check the tariff per product and any sanctions or restrictions.'],
      s: ['euAgr']
    }
  };

  /* Kansen vanuit Nederland: land > sector > [tekst nl, tekst en, bron] */
  var OPP = {
    '484': {
      agri: ['Mexico telt circa 58.000 hectare beschermde teelt, waarvan ongeveer 20% hightech kassen. De sector zoekt naar modernisering van eenvoudige systemen.', 'Mexico has about 58,000 hectares of protected cultivation, roughly 20% of it high-tech greenhouses. The sector is looking to upgrade simpler systems.', 'mbn'],
      energy: ['Mexico wees in december 2026 46 zon- en windprojecten toe, samen 9.203 MW. Dat is een concreet startpunt voor leveranciers van techniek en diensten.', 'In December 2026 Mexico awarded 46 solar and wind projects totalling 9,203 MW: a concrete starting point for suppliers of technology and services.', 'expansion'],
      industry: ['RVO ziet kansen in automotive, luchtvaart, elektronica en medische technologie. Bedrijven verplaatsen productie dichter naar de Noord-Amerikaanse markt.', 'The Netherlands Enterprise Agency (RVO) sees opportunities in automotive, aerospace, electronics and medical technology, as companies move production closer to the North American market.', 'rvoMxH'],
      trade: ['Nederland exporteerde in 2025 voor € 3,7 miljard naar Mexico en importeerde voor € 2,3 miljard.', 'In 2025 the Netherlands exported €3.7 billion to Mexico and imported €2.3 billion.', 'cbsLatam'],
      water: ['RVO noemt de circulaire economie als een van de kansrijke sectoren in Mexico.', 'RVO names the circular economy as one of the promising sectors in Mexico.', 'rvoMx'],
      health: ['RVO ziet kansen in medische apparatuur en in oplossingen voor beeldvorming en diagnostiek.', 'RVO sees opportunities in medical equipment and in imaging and diagnostics.', 'rvoMxH'],
      tech: ['RVO noemt halfgeleiders, industriële automatisering en digitale technologie als kansen.', 'RVO names semiconductors, industrial automation and digital technology as opportunities.', 'rvoMxH']
    },
    '840': {
      agri: ['RVO noemt innovatie in de landbouw als een van de kansen voor Nederlandse bedrijven in de VS.', 'RVO names agricultural innovation as one of the opportunities for Dutch companies in the US.', 'rvoUs'],
      energy: ['RVO noemt waterstof, wind en zon als kansrijk. Beleid en voorwaarden verschillen sterk per staat, dus de keuze van de staat komt eerst.', 'RVO names hydrogen, wind and solar as promising. Policy and conditions differ widely by state, so choosing the state comes first.', 'rvoUs'],
      industry: ['Machines, waaronder chipmachines, horen bij de belangrijkste Nederlandse exportproducten naar de VS. Van de totale export is 70% van Nederlandse makelij.', 'Machinery, including chip-making machines, is among the main Dutch exports to the US. Of total exports, 70% is Dutch-made.', 'cbsUs'],
      trade: ['Nederland exporteerde in 2024 voor € 38,2 miljard aan goederen naar de VS en importeerde voor € 59,7 miljard.', 'In 2024 the Netherlands exported €38.2 billion in goods to the US and imported €59.7 billion.', 'cbsUs'],
      water: ['RVO noemt kustbescherming, rivierbeheer en droogte als onderwerpen waarop Nederlandse kennis gevraagd is.', 'RVO names coastal protection, river management and drought as areas for Dutch expertise.', 'rvoUs'],
      health: ['RVO noemt klinisch onderzoek, digitale zorg en medische hulpmiddelen als kansrijk.', 'RVO names clinical research, eHealth and medical devices as promising.', 'rvoUs'],
      tech: ['RVO noemt fintech en cybersecurity als kansrijk.', 'RVO names fintech and cybersecurity as promising.', 'rvoUs']
    },
    '076': {
      agri: ['In de zuidelijke deelstaat Rio Grande do Sul ziet RVO kansen in irrigatie, drainage en een gevarieerdere landbouw.', 'In the southern state of Rio Grande do Sul, RVO sees opportunities in irrigation, drainage and more diversified farming.', 'rvoBrI'],
      energy: ['Brazilië gunde in december 2026 circa 3 GW aan batterijopslag, verdeeld over 93 projecten. Die moeten uiterlijk 1 augustus 2028 stroom leveren.', 'In December 2026 Brazil awarded about 3 GW of battery storage across 93 projects, which must supply power by 1 August 2028.', 'esn'],
      industry: ['De Braziliaanse invoerrechten op machines, 14 tot 20%, worden voor 93% van de EU-export afgebouwd, meestal in tien jaar.', 'Brazilian import duties on machinery, 14 to 20%, are being phased out for 93% of EU exports, mostly over ten years.', 'mercosur'],
      trade: ['Nederland exporteerde in 2025 voor € 10,8 miljard naar Brazilië en importeerde voor € 16,2 miljard.', 'In 2025 the Netherlands exported €10.8 billion to Brazil and imported €16.2 billion.', 'cbsLatam'],
      water: ['RVO noemt watermanagement en infrastructuur als kansrijke sectoren in Brazilië.', 'RVO names water management and infrastructure as promising sectors in Brazil.', 'rvoBr'],
      health: ['Brazilië importeerde in 2023 voor $ 6,3 miljard aan medische apparatuur.', 'Brazil imported $6.3 billion in medical equipment in 2023.', 'brHealth']
    },
    '124': {
      agri: ['Canada trekt CAD 750 miljoen uit voor beschermde teelt, met een looptijd tot en met maart 2033. De eerste aanvraagronde is op 23 december 2026 gesloten.', 'Canada has set aside CAD 750 million for controlled environment agriculture, running to March 2033. The first application round closed on 23 December 2026.', 'caCea'],
      energy: ['RVO noemt waterkracht en biobrandstoffen als gebieden waarop Canada innoveert.', 'RVO names hydropower and biofuels as areas of Canadian innovation.', 'rvoCa'],
      industry: ['RVO noemt batterijen, met name de verwerking en recycling van batterijmaterialen, en de automotive-sector.', 'RVO names batteries, especially processing and recycling of battery materials, and the automotive sector.', 'rvoCa'],
      tech: ['RVO noemt AI en quantumtechnologie als gebieden waarop Canada innoveert.', 'RVO names AI and quantum technology as areas of Canadian innovation.', 'rvoCa']
    },
    '170': {
      agri: ['RVO noemt land- en tuinbouw als kansrijke sector voor Nederlandse ondernemers.', 'RVO names agriculture and horticulture as a promising sector for Dutch companies.', 'rvoCo'],
      energy: ['RVO noemt energie als kansrijke sector voor Nederlandse ondernemers.', 'RVO names energy as a promising sector for Dutch companies.', 'rvoCo'],
      trade: ['RVO noemt logistiek als kansrijke sector. Nederland exporteerde in 2025 voor € 1,1 miljard naar Colombia en importeerde voor € 1,3 miljard.', 'RVO names logistics as a promising sector. In 2025 the Netherlands exported €1.1 billion to Colombia and imported €1.3 billion.', 'cbsLatam', 'rvoCo'],
      water: ['De stad Cartagena zet in op duurzame oplossingen in de watersector. RVO publiceerde er een marktrapport over.', 'The city of Cartagena is investing in sustainable water solutions. RVO has published a market report on it.', 'rvoCoW'],
      health: ['RVO noemt life sciences en gezondheid als kansrijke sector.', 'RVO names life sciences and health as a promising sector.', 'rvoCo']
    },
    '152': {
      agri: ['RVO noemt landbouw als een van de kansrijke sectoren in Chili.', 'RVO names agriculture as one of the promising sectors in Chile.', 'rvoCl'],
      energy: ['RVO noemt duurzame energie als een van de kansrijke sectoren in Chili.', 'RVO names renewable energy as one of the promising sectors in Chile.', 'rvoCl'],
      industry: ['RVO noemt mijnbouw en techniek als kansrijke sectoren in Chili.', 'RVO names mining and engineering as promising sectors in Chile.', 'rvoCl'],
      trade: ['Nederland exporteerde in 2025 voor € 909 miljoen naar Chili en importeerde voor € 966 miljoen.', 'In 2025 the Netherlands exported €909 million to Chile and imported €966 million.', 'cbsLatam']
    },
    '032': {
      agri: ['RVO ziet kansen in de logistieke infrastructuur voor de landbouwsector.', 'RVO sees opportunities in logistics infrastructure for the agricultural sector.', 'rvoAr'],
      energy: ['RVO noemt energiewinning als een sector die steeds belangrijker wordt.', 'RVO names energy production as a sector of growing importance.', 'rvoAr'],
      trade: ['Nederland exporteerde in 2025 voor € 2,0 miljard naar Argentinië en importeerde voor € 7,4 miljard.', 'In 2025 the Netherlands exported €2.0 billion to Argentina and imported €7.4 billion.', 'cbsLatam'],
      tech: ['RVO ziet kansen in digitalisering en in de automatisering van processen.', 'RVO sees opportunities in digitalisation and process automation.', 'rvoAr']
    },
    '188': { trade: ['Nederland exporteerde in 2025 voor € 180 miljoen naar Costa Rica en importeerde voor € 1,9 miljard.', 'In 2025 the Netherlands exported €180 million to Costa Rica and imported €1.9 billion.', 'cbsLatam'] },
    '328': { trade: ['Nederland exporteerde in 2025 voor € 103 miljoen naar Guyana en importeerde voor € 1,6 miljard.', 'In 2025 the Netherlands exported €103 million to Guyana and imported €1.6 billion.', 'cbsLatam'] },
    '591': { trade: ['Panama werd op de Business Dialogue van RVO in juli 2026 genoemd als mogelijke uitvalsbasis voor de regio.', 'At RVO’s Business Dialogue in July 2026, Panama was mentioned as a possible base for the region.', 'rvoLac'] }
  };

  /* Bestaande import naar Nederland, voor de richting Amerika's > Nederland */
  var FLOW = {
    '484': ['€ 2,3 miljard', '€2.3 billion', '2025', 'cbsLatam'], '076': ['€ 16,2 miljard', '€16.2 billion', '2025', 'cbsLatam'],
    '032': ['€ 7,4 miljard', '€7.4 billion', '2025', 'cbsLatam'], '170': ['€ 1,3 miljard', '€1.3 billion', '2025', 'cbsLatam'],
    '152': ['€ 966 miljoen', '€966 million', '2025', 'cbsLatam'], '188': ['€ 1,9 miljard', '€1.9 billion', '2025', 'cbsLatam'],
    '328': ['€ 1,6 miljard', '€1.6 billion', '2025', 'cbsLatam'], '840': ['€ 59,7 miljard', '€59.7 billion', '2024', 'cbsUs']
  };

  /* Producteisen bij invoer in Nederland, per sector */
  var REQ_IN = {
    agri: ['Vers en gekoeld groente en fruit heeft meestal een fytosanitair certificaat nodig. De zending wordt vooraf aangemeld bij de NVWA en het KCB controleert de kwaliteit.', 'Fresh and chilled fruit and vegetables usually need a phytosanitary certificate. The shipment is pre-notified to the Dutch food safety authority (NVWA), and the KCB inspects quality.', 'kvkFruit'],
    energy: ['Lever je batterijen? Vanaf 18 februari 2027 is in de EU een digitaal batterijpaspoort verplicht voor onder meer thuisbatterijen en industriële batterijen.', 'Supplying batteries? From 18 February 2027 the EU requires a digital battery passport for home storage and industrial batteries, among others.', 'battery'],
    industry: ['Machines hebben een CE-markering, een conformiteitsverklaring en een technisch dossier nodig. Vanaf 20 januari 2027 gelden de eisen van de nieuwe Machineverordening.', 'Machinery needs CE marking, a declaration of conformity and a technical file. From 20 January 2027 the requirements of the new Machinery Regulation apply.', 'kvkMach'],
    trade: ['Voor de invoer heb je een EORI-nummer nodig en een Taric-code per product. Die code bepaalt de invoerrechten en eventuele extra maatregelen.', 'To import you need an EORI number and a Taric code per product. That code determines import duties and any additional measures.', 'kvkImp']
  };
  var REQ_IN_ANY = ['Welke producteisen gelden, verschilt per product. Voor sommige producten is een CE-markering verplicht, voor andere gelden eigen Europese of Nederlandse regels.', 'Product requirements differ per product. Some need CE marking, while others are subject to separate EU or Dutch rules.', 'kvkReq'];

  /* Producteisen bij uitvoer, per land (en eventueel sector) */
  var REQ_OUT = {
    '484': { any: ['De meeste consumentenproducten moeten voldoen aan Mexicaanse normen (NOM) en een Spaanstalig etiket hebben. Meestal regelt de Mexicaanse importeur dit.', 'Most retail products must meet Mexican standards (NOMs) and carry a Spanish label. The Mexican importer usually arranges this.', 'mxLabel'] },
    '840': {
      agri: ['Lever je voedingsmiddelen? Buitenlandse voedselbedrijven registreren zich bij de FDA en melden zendingen vooraf aan.', 'Supplying food? Foreign food facilities register with the FDA and give prior notice of shipments.', 'fda'],
      any: ['Regels verschillen per staat. Dat geldt ook voor de omzetbelasting, die zelfs binnen een staat kan verschillen.', 'Rules differ by state. So does sales tax, which can even vary within a state.', 'kvkUs']
    },
    '076': { any: ['Je Braziliaanse importeur moet geregistreerd zijn voor het douanesysteem Siscomex. Kleine fouten in de papieren kunnen al vertraging geven.', 'Your Brazilian importer must be registered for the Siscomex customs system. Even small errors in the paperwork can cause delays.', 'brCustoms'] }
  };
  var STEP = {
    out: ['Bepaal de goederencode van je product. Zoek daarna in Access2Markets het tarief, de oorsprongsregels en de invoereisen op.', 'Determine the commodity code of your product. Then look up the tariff, rules of origin and import requirements in Access2Markets.', 'a2m'],
    in: ['Bepaal de Taric-code van je product en leg vast wie de importeur in Nederland is. Die is verantwoordelijk voor de aangifte en een groot deel van de producteisen.', 'Determine the Taric code of your product and decide who acts as importer in the Netherlands, responsible for the declaration and many product requirements.', 'kvkImp']
  };

  /* Uitgewerkte voorbeeldvragen */
  var Q = {
    '484': {
      agri: { out: ['Wij leveren kastechniek en willen starten in Mexico. Waar beginnen we?', 'We supply greenhouse technology and want to start in Mexico. Where do we begin?'], in: ['Wij telen avocado’s in Mexico en zoeken een importeur in Nederland. Wat moeten we regelen?', 'We grow avocados in Mexico and are looking for a Dutch importer. What do we need to arrange?'] },
      energy: { out: ['Wij onderhouden zonneparken. Liggen er kansen in Mexico?', 'We maintain solar farms. Are there opportunities in Mexico?'], in: ['Wij maken onderdelen voor energieopslag in Monterrey. Hoe komen we op de Nederlandse markt?', 'We make energy storage components in Monterrey. How do we enter the Dutch market?'] },
      industry: { out: ['Wij bouwen machines voor de auto-industrie. Is Mexico een logische volgende markt?', 'We build machines for the automotive industry. Is Mexico a logical next market?'], in: ['Onze fabriek in Querétaro wil machines leveren aan Nederlandse klanten. Waar moeten we aan voldoen?', 'Our factory in Querétaro wants to supply machines to Dutch customers. What must we comply with?'] },
      trade: { out: ['Wij zijn een groothandel in woonproducten en willen verkopen in Mexico. Wat komt daarbij kijken?', 'We are a homeware wholesaler and want to sell in Mexico. What does that involve?'], in: ['Wij maken keramiek in Puebla en willen leveren aan Nederlandse winkels. Hoe pakken we dat aan?', 'We make ceramics in Puebla and want to supply Dutch retailers. How do we approach this?'] }
    },
    '840': {
      agri: { out: ['Wij maken kaas en willen verkopen in de Verenigde Staten. Wat moeten we weten?', 'We make cheese and want to sell in the United States. What should we know?'], in: ['Wij telen bessen in Oregon en willen leveren aan Nederland. Wat moeten we regelen?', 'We grow berries in Oregon and want to supply the Netherlands. What do we need to arrange?'] },
      energy: { out: ['Wij ontwikkelen waterstoftechniek. In welke staat beginnen we?', 'We develop hydrogen technology. In which state do we start?'], in: ['Wij maken thuisbatterijen in Texas. Kunnen we die in Nederland verkopen?', 'We make home batteries in Texas. Can we sell them in the Netherlands?'] },
      industry: { out: ['Wij bouwen verpakkingsmachines en zoeken een distributeur in de Verenigde Staten. Waar letten we op?', 'We build packaging machines and are looking for a US distributor. What should we watch for?'], in: ['Wij maken machines in Ohio en willen leveren aan Nederlandse fabrieken. Wat is er nodig?', 'We make machines in Ohio and want to supply Dutch factories. What is required?'] },
      trade: { out: ['Wij verkopen fietsaccessoires en willen starten in de Verenigde Staten. Wat kost de grens ons?', 'We sell bicycle accessories and want to start in the United States. What will the border cost us?'], in: ['Wij willen Nederland gebruiken als distributiepunt voor Europa. Hoe begint dat?', 'We want to use the Netherlands as a distribution hub for Europe. How does that start?'] }
    },
    '076': {
      agri: { out: ['Wij leveren irrigatiesystemen. Waar in Brazilië liggen kansen?', 'We supply irrigation systems. Where in Brazil are the opportunities?'], in: ['Wij telen mango’s in Bahia en willen exporteren naar Nederland. Wat zijn de eisen?', 'We grow mangoes in Bahia and want to export to the Netherlands. What are the requirements?'] },
      energy: { out: ['Wij leveren techniek voor batterijopslag. Is Brazilië nu interessant?', 'We supply battery storage technology. Is Brazil interesting right now?'], in: ['Wij maken industriële batterijen in São Paulo. Wat vraagt de Nederlandse markt?', 'We make industrial batteries in São Paulo. What does the Dutch market require?'] },
      industry: { out: ['Wij exporteren voedselverwerkingsmachines. Wat verandert er door het akkoord met Mercosur?', 'We export food processing machines. What changes with the Mercosur agreement?'], in: ['Wij maken pompen in Santa Catarina en willen leveren aan Nederland. Waar beginnen we?', 'We make pumps in Santa Catarina and want to supply the Netherlands. Where do we begin?'] },
      trade: { out: ['Wij zijn een groothandel en overwegen Brazilië. Hoe groot is de markt voor Nederland?', 'We are a wholesaler considering Brazil. How large is the market for the Netherlands?'], in: ['Wij exporteren natuursteen uit Brazilië. Hoe werkt invoer via Nederland?', 'We export natural stone from Brazil. How does importing through the Netherlands work?'] }
    }
  };

  /* Laag 2: de keuzes die in een adviestraject op tafel komen */
  var ADVICE = {
    agri: [['Welke regio en welke teelt eerst: waar is de vraag groot en de logistiek haalbaar?', 'Which region and crop first: where is demand high and logistics feasible?'], ['Welke producten en welk seizoen passen bij de vraag van Nederlandse afnemers?', 'Which products and season match demand from Dutch buyers?']],
    energy: [['Rechtstreeks meedoen aan projecten, of leveren aan partijen die al zijn geselecteerd?', 'Join projects directly, or supply parties that have already been selected?'], ['Eerst certificeren voor de hele EU, of starten met één Nederlandse projectpartner?', 'Certify for the whole EU first, or start with one Dutch project partner?']],
    industry: [['Verkopen via een distributeur, of service en onderdelen dicht bij de klant organiseren?', 'Sell through a distributor, or organise service and parts close to the customer?'], ['Een eigen importeur kiezen, of samenwerken met een Nederlandse machinebouwer?', 'Appoint your own importer, or partner with a Dutch machine builder?']],
    trade: [['Eén grote afnemer, een lokale importeur of online verkoop: welke route past bij je marge?', 'One large buyer, a local importer or online sales: which route fits your margin?'], ['Voorraad in Nederland aanhouden, of per bestelling verschepen?', 'Hold stock in the Netherlands, or ship per order?']],
    other: [['Welke opdrachtgever of partner geeft je in dit land de eerste referentie?', 'Which client or partner will give you your first reference in this country?'], ['Welke Nederlandse partner opent de deur naar je eerste klant?', 'Which Dutch partner opens the door to your first customer?']]
  };

  /* Laag 3: lokale kennis */
  var LOCAL = {
    '484': [[['Spaans is de voertaal. Buiten het noorden is Engels minder gangbaar.', 'Spanish is the working language. English is less common outside the north.'], ['Persoonlijke relaties, loyaliteit en vertrouwen wegen zwaarder dan een puur economische redenering.', 'Personal relationships, loyalty and trust matter more than purely economic reasoning.']], 'rvoMx'],
    '840': [[['Resultaten tellen. Feiten en cijfers overtuigen, bescheidenheid wordt niet verwacht.', 'Results count. Facts and figures persuade, and modesty is not expected.'], ['Managers beslissen vaak zonder eerst hun team te raadplegen.', 'Managers often decide without consulting their team first.']], 'rvoUs'],
    '076': [[['Communiceer in het Portugees. Spaans kan als ongevoelig worden ervaren.', 'Communicate in Portuguese. Using Spanish may come across as insensitive.'], ['Bezoek je partners persoonlijk en verwacht minder directheid dan in Nederland.', 'Visit partners in person and expect less directness than in the Netherlands.']], 'rvoBr'],
    '124': [[['Plan afspraken enkele weken vooruit en wees op tijd.', 'Schedule meetings several weeks ahead and be on time.'], ['Herhaald bezoek helpt om de relatie op te bouwen. Behandel Canada niet als verlengstuk van de VS.', 'Repeated visits help build the relationship. Do not treat Canada as an extension of the US.']], 'rvoCa'],
    '170': [[['Een gesprek begint vaak met familie, voetbal, muziek of cultuur.', 'Conversations often start with family, football, music or culture.'], ['Tijden zijn soms flexibel. Wil je stipt beginnen, spreek dat dan uitdrukkelijk af.', 'Timing can be flexible. If you want a punctual start, say so explicitly.']], 'rvoCo'],
    '152': [[['Spaans is de voertaal. Neem een tolk mee als je de taal niet spreekt.', 'Spanish is the working language. Bring an interpreter if you do not speak it.'], ['Neem de tijd voor persoonlijke relaties en wees zelf punctueel bij formele afspraken.', 'Take time for personal relationships and be punctual for formal meetings.']], 'rvoCl'],
    '032': [[['Neem ruim de tijd om een zakenrelatie op te bouwen.', 'Allow plenty of time to build a business relationship.'], ['Verdiep je in de professionele achtergrond van je partner en toon ook interesse in familie en sociaal leven.', 'Learn about your partner’s professional background and show interest in family and social life.']], 'rvoAr']
  };

  return { CHECKED: CHECKED, SRC: SRC, SECTORS: SECTORS, COUNTRIES: COUNTRIES, AGREEMENTS: AGREEMENTS, OPP: OPP, FLOW: FLOW,
    REQ_IN: REQ_IN, REQ_IN_ANY: REQ_IN_ANY, REQ_OUT: REQ_OUT, STEP: STEP, Q: Q, ADVICE: ADVICE, LOCAL: LOCAL };
})();
