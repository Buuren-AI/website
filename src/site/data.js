/* Inhoud van de mini-demo. Elke tekst is [Nederlands, Engels].
   Vooraf opgestelde voorbeelden, geen live AI. De bronnen bij de feiten worden buiten deze repo bewaard.
   Overgenomen uit de versie met de vlakke wereldkaart (pull request 4). */
export const DATA = (function () {
  /* id = ISO-landnummer in de kaart: [nl, en, breedte, lengte] */
  var COUNTRIES = {
    '124': ['Canada', 'Canada', 57, -100],
    '840': ['de Verenigde Staten', 'the United States', 39, -98],
    '484': ['Mexico', 'Mexico', 23.5, -102]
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

  /* Handelsafspraken: t = kop, w = label */
  var AGREEMENTS = {
    '124': {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['Sinds 2017', 'Since 2017'],
      out: ['Het handelsakkoord tussen de EU en Canada (CETA) heeft de invoerrechten op industrieproducten en de meeste landbouwproducten geschrapt. Voor onder meer kaas gelden quota. Je moet de Europese oorsprong kunnen aantonen.', 'The EU-Canada trade agreement (CETA) removed import duties on industrial goods and most agricultural products. Quotas apply to cheese, among others. You must be able to prove EU origin.'],
      in: ['Het handelsakkoord tussen de EU en Canada (CETA) heeft de invoerrechten op industrieproducten en de meeste andere producten geschrapt. Je moet de Canadese oorsprong kunnen aantonen.', 'The EU-Canada trade agreement (CETA) removed import duties on industrial goods and most other products. You must be able to prove Canadian origin.']
    },
    '840': {
      t: ['Heffingen', 'Tariffs'], w: ['Sinds juli 2026', 'Since July 2026'],
      out: ['Voor de meeste producten uit de EU geldt sinds 24 juli 2026 een Amerikaanse heffing van 10%. Voor onder meer staal, aluminium, koper en bepaalde geneesmiddelen gelden andere tarieven.', 'Most EU products have faced a 10% US tariff since 24 July 2026. Different rates apply to steel, aluminium, copper and certain medicines, among others.'],
      in: ['De EU rekent sinds 1 juli 2026 geen invoerrechten meer voor een lijst Amerikaanse producten. Of jouw product erop staat, hangt af van de goederencode. De importeur moet de Amerikaanse oorsprong kunnen aantonen.', 'Since 1 July 2026 the EU has charged no import duty on a list of US products. Whether yours is on it depends on the commodity code. The importer must be able to prove US origin.']
    },
    '484': {
      t: ['Handelsakkoord en tarief', 'Trade agreement and tariff'], w: ['In beweging', 'Changing'],
      out: ['Nu geldt het akkoord tussen de EU en Mexico uit 2000. Het vernieuwde akkoord is door de EU geratificeerd en wacht nog op de Mexicaanse Senaat. Reken je plan daarom met beide situaties door.', 'The EU-Mexico agreement from 2000 applies today. The EU has ratified the updated agreement, which still awaits the Mexican Senate. Run the numbers for both situations.'],
      in: ['Nu geldt het akkoord tussen de EU en Mexico uit 2000. Het vernieuwde akkoord is door de EU geratificeerd en wacht nog op de Mexicaanse Senaat. Tot die tijd gelden de huidige tarieven en oorsprongsregels.', 'The EU-Mexico agreement from 2000 applies today. The EU has ratified the updated agreement, which still awaits the Mexican Senate. Until then, current tariffs and rules of origin apply.']
    }
  };

  /* Kansen vanuit Nederland */
  var OPP = {
    '124': {
      agri: ['Canada trekt CAD 750 miljoen uit voor beschermde teelt, met een looptijd tot en met maart 2033. De eerste aanvraagronde is op 23 december 2026 gesloten.', 'Canada has set aside CAD 750 million for controlled environment agriculture, running to March 2033. The first application round closed on 23 December 2026.'],
      energy: ['Canada innoveert in waterkracht, biobrandstoffen en de verwerking van batterijmaterialen. Daar liggen aanknopingspunten voor Nederlandse techniek.', 'Canada is innovating in hydropower, biofuels and battery materials processing, which offers openings for Dutch technology.'],
      industry: ['Canada heeft grote voorraden nikkel, kobalt, lithium en grafiet. Nederlandse kennis van logistiek, datamodellen en recycling kan daar een rol spelen.', 'Canada has large reserves of nickel, cobalt, lithium and graphite. Dutch expertise in logistics, data modelling and recycling can play a role.'],
      trade: ['Nederland exporteerde in 2023 voor € 5,5 miljard aan goederen en diensten naar Canada en importeerde voor € 6 miljard.', 'In 2023 the Netherlands exported €5.5 billion in goods and services to Canada and imported €6 billion.'],
      water: ['Canadese en Nederlandse experts werken al samen aan waterveiligheid, bijvoorbeeld bij de bescherming van Port Lands in Toronto.', 'Canadian and Dutch experts already work together on flood protection, for example at Port Lands in Toronto.'],
      health: ['Canada investeert miljarden in bioproductie, genetische medicijnen en digitale zorg. Dat sluit aan op Nederlandse biotech en medische technologie.', 'Canada is investing billions in bioproduction, genetic medicines and digital health, a good match for Dutch biotech and medtech.'],
      tech: ['Kunstmatige intelligentie en quantumtechnologie zijn gebieden waarop Canada innoveert.', 'Artificial intelligence and quantum technology are areas of Canadian innovation.']
    },
    '840': {
      agri: ['Innovatie in de landbouw is een van de kansrijke gebieden voor Nederlandse bedrijven in de VS.', 'Agricultural innovation is one of the promising areas for Dutch companies in the US.'],
      energy: ['Waterstof, wind en zon zijn kansrijk. Beleid en voorwaarden verschillen sterk per staat, dus de keuze van de staat komt eerst.', 'Hydrogen, wind and solar are promising. Policy and conditions differ widely by state, so choosing the state comes first.'],
      industry: ['Machines, waaronder chipmachines, horen bij de belangrijkste Nederlandse exportproducten naar de VS. Van de totale export is 70% van Nederlandse makelij.', 'Machinery, including chip-making machines, is among the main Dutch exports to the US. Of total exports, 70% is Dutch-made.'],
      trade: ['Nederland exporteerde in 2024 voor € 38,2 miljard aan goederen naar de VS en importeerde voor € 59,7 miljard.', 'In 2024 the Netherlands exported €38.2 billion in goods to the US and imported €59.7 billion.'],
      water: ['Kustbescherming, rivierbeheer en droogte zijn onderwerpen waarop Nederlandse kennis van pas komt.', 'Coastal protection, river management and drought are areas where Dutch expertise is relevant.'],
      health: ['Klinisch onderzoek, digitale zorg en medische hulpmiddelen zijn kansrijk voor Nederlandse bedrijven.', 'Clinical research, eHealth and medical devices are promising for Dutch companies.'],
      tech: ['Fintech en cybersecurity zijn kansrijk voor Nederlandse bedrijven.', 'Fintech and cybersecurity are promising for Dutch companies.']
    },
    '484': {
      agri: ['Mexico telt circa 58.000 hectare beschermde teelt, waarvan ongeveer 20% hightech kassen. De sector zoekt naar modernisering van eenvoudige systemen.', 'Mexico has about 58,000 hectares of protected cultivation, roughly 20% of it high-tech greenhouses. The sector is looking to upgrade simpler systems.'],
      energy: ['Mexico wees in december 2026 46 zon- en windprojecten toe, samen 9.203 MW. Dat is een concreet startpunt voor leveranciers van techniek en diensten.', 'In December 2026 Mexico awarded 46 solar and wind projects totalling 9,203 MW: a concrete starting point for suppliers of technology and services.'],
      industry: ['Er liggen kansen in automotive, luchtvaart, elektronica en medische technologie. Bedrijven verplaatsen productie dichter naar de Noord-Amerikaanse markt.', 'There are opportunities in automotive, aerospace, electronics and medical technology, as companies move production closer to the North American market.'],
      trade: ['Nederland exporteerde in 2025 voor € 3,7 miljard aan goederen naar Mexico en importeerde voor € 2,3 miljard.', 'In 2025 the Netherlands exported €3.7 billion in goods to Mexico and imported €2.3 billion.'],
      water: ['De circulaire economie is een van de kansrijke sectoren voor Nederlandse bedrijven in Mexico.', 'The circular economy is one of the promising sectors for Dutch companies in Mexico.'],
      health: ['Er liggen kansen in medische apparatuur en in oplossingen voor beeldvorming en diagnostiek.', 'There are opportunities in medical equipment and in imaging and diagnostics.'],
      tech: ['Halfgeleiders, industriële automatisering en digitale technologie zijn kansrijk.', 'Semiconductors, industrial automation and digital technology are promising.']
    }
  };

  /* Bestaande handel, voor de richting naar Nederland */
  var FLOW = {
    '124': ['Nederland importeerde in 2023 voor € 6 miljard aan goederen en diensten uit Canada.', 'In 2023 the Netherlands imported €6 billion in goods and services from Canada.'],
    '840': ['Nederland importeerde in 2024 voor € 59,7 miljard aan goederen uit de Verenigde Staten.', 'In 2024 the Netherlands imported €59.7 billion in goods from the United States.'],
    '484': ['Nederland importeerde in 2025 voor € 2,3 miljard aan goederen uit Mexico.', 'In 2025 the Netherlands imported €2.3 billion in goods from Mexico.']
  };

  /* Producteisen bij invoer in Nederland, per sector */
  var CE = ['Machines hebben een CE-markering, een conformiteitsverklaring en een technisch dossier nodig. Vanaf 20 januari 2027 gelden de eisen van de nieuwe Machineverordening.', 'Machinery needs CE marking, a declaration of conformity and a technical file. From 20 January 2027 the requirements of the new Machinery Regulation apply.'];
  var REQ_IN = {
    agri: ['Vers en gekoeld groente en fruit heeft meestal een fytosanitair certificaat nodig. De zending wordt vooraf aangemeld bij de NVWA en het KCB controleert de kwaliteit.', 'Fresh and chilled fruit and vegetables usually need a phytosanitary certificate. The shipment is pre-notified to the Dutch food safety authority (NVWA), and the KCB inspects quality.'],
    energy: ['Lever je batterijen? Vanaf 18 februari 2027 is in de EU een digitaal batterijpaspoort verplicht voor onder meer thuisbatterijen en industriële batterijen.', 'Supplying batteries? From 18 February 2027 the EU requires a digital battery passport for home storage and industrial batteries, among others.'],
    industry: CE,
    trade: ['Voor de invoer heb je een EORI-nummer nodig en een Taric-code per product. Die code bepaalt de invoerrechten en eventuele extra maatregelen.', 'To import you need an EORI number and a Taric code per product. That code determines import duties and any additional measures.'],
    water: CE,
    health: ['Medische hulpmiddelen hebben een CE-markering nodig. Producten met een hoger risico worden vooraf beoordeeld door een onafhankelijke instantie.', 'Medical devices need CE marking. Higher-risk products are first assessed by an independent body.'],
    tech: ['Elektrische apparatuur heeft een CE-markering nodig. De importeur is ervoor verantwoordelijk dat het product aan de eisen voldoet.', 'Electrical equipment needs CE marking. The importer is responsible for making sure the product meets the requirements.']
  };

  /* Producteisen bij uitvoer: per sector, anders 'any' */
  var REQ_OUT = {
    '124': {
      agri: ['Voor de invoer van de meeste levensmiddelen is een Canadese vergunning nodig, de Safe Food for Canadians-licentie. Spreek af wie die aanvraagt: jij of je importeur.', 'Importing most foods requires a Safe Food for Canadians licence. Agree who applies for it: you or your importer.'],
      trade: ['De meeste voorverpakte consumentenproducten hebben een etiket in het Engels en het Frans nodig. In Québec gelden strengere taaleisen.', 'Most prepackaged consumer goods need labels in English and French. Québec has stricter language rules.'],
      any: ['Provincies kunnen eigen eisen stellen. In British Columbia moet elektrische apparatuur bijvoorbeeld een keurmerk of goedkeuring hebben van een in Canada erkende instantie.', 'Provinces can set their own requirements. In British Columbia, for example, electrical equipment must carry a mark or approval from a body accredited in Canada.']
    },
    '840': {
      agri: ['Lever je voedingsmiddelen? Buitenlandse voedselbedrijven registreren zich bij de FDA en melden zendingen vooraf aan.', 'Supplying food? Foreign food facilities register with the FDA and give prior notice of shipments.'],
      any: ['Regels verschillen per staat. Dat geldt ook voor de omzetbelasting, die zelfs binnen een staat kan verschillen.', 'Rules differ by state. So does sales tax, which can even vary within a state.']
    },
    '484': {
      agri: ['Voedingsmiddelen voor de winkel hebben een Spaanstalig etiket nodig dat voldoet aan de Mexicaanse norm NOM-051. Meestal regelt de importeur dit.', 'Food sold at retail needs a Spanish label that complies with Mexican standard NOM-051. The importer usually arranges this.'],
      trade: ['De meeste consumentenproducten moeten voldoen aan Mexicaanse normen (NOM) en een Spaanstalig etiket hebben. Meestal regelt de Mexicaanse importeur dit.', 'Most retail products must meet Mexican standards (NOMs) and carry a Spanish label. The Mexican importer usually arranges this.'],
      any: ['Sinds 9 december 2025 is een elektronische verklaring van de douanewaarde verplicht. Controleer per product ook welke Mexicaanse normen (NOM) gelden.', 'An electronic declaration of customs value has been mandatory since 9 December 2025. Also check which Mexican standards (NOMs) apply per product.']
    }
  };

  var STEP = {
    out: ['Bepaal de goederencode van je product. Zoek daarna het tarief, de oorsprongsregels en de invoereisen op, en bepaal wie de invoer regelt.', 'Determine the commodity code of your product. Then look up the tariff, rules of origin and import requirements, and decide who handles the import.'],
    in: ['Bepaal de Taric-code van je product en leg vast wie de importeur in Nederland is. Die is verantwoordelijk voor een groot deel van de producteisen.', 'Determine the Taric code of your product and decide who acts as importer in the Netherlands, who is responsible for many of the product requirements.']
  };

  /* Voorbeeldvragen */
  var Q = {
    '124': {
      agri: { out: ['Wij leveren ledverlichting voor kassen. Is Canada een goede volgende markt?', 'We supply LED lighting for greenhouses. Is Canada a good next market?'], in: ['Wij telen blauwe bessen in British Columbia en zoeken een Nederlandse afnemer. Wat moeten we regelen?', 'We grow blueberries in British Columbia and are looking for a Dutch buyer. What do we need to arrange?'] },
      energy: { out: ['Wij recyclen batterijmaterialen. Welke kansen biedt Canada?', 'We recycle battery materials. What opportunities does Canada offer?'], in: ['Wij maken batterijsystemen in Québec. Hoe komen we op de Nederlandse markt?', 'We make battery systems in Québec. How do we enter the Dutch market?'] },
      industry: { out: ['Wij leveren sorteertechniek aan de mijnbouw. Waar beginnen we in Canada?', 'We supply sorting technology to the mining industry. Where do we begin in Canada?'], in: ['Wij bouwen machines in Ontario en willen leveren aan Nederlandse fabrieken. Wat is er nodig?', 'We build machines in Ontario and want to supply Dutch factories. What is required?'] },
      trade: { out: ['Wij verkopen kinderkleding en willen starten in Canada. Waar letten we op?', 'We sell children’s clothing and want to start in Canada. What should we watch for?'], in: ['Wij verkopen buitensportartikelen in Canada en willen een magazijn in Nederland. Hoe begint dat?', 'We sell outdoor gear in Canada and want a warehouse in the Netherlands. How does that start?'] },
      water: { out: ['Wij ontwerpen waterkeringen. Hoe komen we in Canada aan een eerste project?', 'We design flood defences. How do we land a first project in Canada?'], in: ['Wij maken waterzuiveringsinstallaties in Alberta. Waar moeten we in Nederland aan voldoen?', 'We make water treatment units in Alberta. What must we comply with in the Netherlands?'] },
      health: { out: ['Wij ontwikkelen software voor ziekenhuizen. Past Canada bij ons?', 'We develop hospital software. Is Canada a fit for us?'], in: ['Wij maken medische sensoren in Toronto. Hoe krijgen we die in Nederland verkocht?', 'We make medical sensors in Toronto. How do we sell them in the Netherlands?'] },
      tech: { out: ['Wij maken meetapparatuur voor quantumonderzoek. Wie zijn onze klanten in Canada?', 'We make measuring equipment for quantum research. Who are our customers in Canada?'], in: ['Wij maken slimme camera’s in Vancouver en zoeken een Nederlandse distributeur. Wat is de eerste stap?', 'We make smart cameras in Vancouver and are looking for a Dutch distributor. What is the first step?'] }
    },
    '840': {
      agri: { out: ['Wij maken kaas en willen verkopen in de Verenigde Staten. Wat moeten we weten?', 'We make cheese and want to sell in the United States. What should we know?'], in: ['Wij telen bessen in Oregon en willen leveren aan Nederland. Wat moeten we regelen?', 'We grow berries in Oregon and want to supply the Netherlands. What do we need to arrange?'] },
      energy: { out: ['Wij ontwikkelen waterstoftechniek. In welke staat beginnen we?', 'We develop hydrogen technology. In which state do we start?'], in: ['Wij maken thuisbatterijen in Texas. Kunnen we die in Nederland verkopen?', 'We make home batteries in Texas. Can we sell them in the Netherlands?'] },
      industry: { out: ['Wij bouwen verpakkingsmachines en zoeken een distributeur in de Verenigde Staten. Waar letten we op?', 'We build packaging machines and are looking for a US distributor. What should we watch for?'], in: ['Wij maken machines in Ohio en willen leveren aan Nederlandse fabrieken. Wat is er nodig?', 'We make machines in Ohio and want to supply Dutch factories. What is required?'] },
      trade: { out: ['Wij verkopen fietsaccessoires en willen starten in de Verenigde Staten. Wat kost de grens ons?', 'We sell bicycle accessories and want to start in the United States. What will the border cost us?'], in: ['Wij willen Nederland gebruiken als distributiepunt voor Europa. Hoe begint dat?', 'We want to use the Netherlands as a distribution hub for Europe. How does that start?'] },
      water: { out: ['Wij adviseren over kustbescherming. Waar in de Verenigde Staten is vraag naar onze kennis?', 'We advise on coastal protection. Where in the United States is our expertise needed?'], in: ['Wij maken pompen in Florida en willen leveren in Nederland. Waar beginnen we?', 'We make pumps in Florida and want to supply the Netherlands. Where do we begin?'] },
      health: { out: ['Wij maken een medisch hulpmiddel. Hoe pakken we de Amerikaanse markt aan?', 'We make a medical device. How do we approach the US market?'], in: ['Wij maken diagnostische apparatuur in Boston. Wat vraagt de Nederlandse markt?', 'We make diagnostic equipment in Boston. What does the Dutch market require?'] },
      tech: { out: ['Wij leveren beveiligingssoftware. Hoe vinden we onze eerste Amerikaanse klant?', 'We supply security software. How do we find our first US customer?'], in: ['Wij maken netwerkapparatuur in Californië. Wat is er nodig om die in Nederland te verkopen?', 'We make network equipment in California. What is needed to sell it in the Netherlands?'] }
    },
    '484': {
      agri: { out: ['Wij leveren kastechniek en willen starten in Mexico. Waar beginnen we?', 'We supply greenhouse technology and want to start in Mexico. Where do we begin?'], in: ['Wij telen avocado’s in Mexico en zoeken een importeur in Nederland. Wat moeten we regelen?', 'We grow avocados in Mexico and are looking for a Dutch importer. What do we need to arrange?'] },
      energy: { out: ['Wij onderhouden zonneparken. Liggen er kansen in Mexico?', 'We maintain solar farms. Are there opportunities in Mexico?'], in: ['Wij maken onderdelen voor energieopslag in Monterrey. Hoe komen we op de Nederlandse markt?', 'We make energy storage components in Monterrey. How do we enter the Dutch market?'] },
      industry: { out: ['Wij bouwen machines voor de auto-industrie. Is Mexico een logische volgende markt?', 'We build machines for the automotive industry. Is Mexico a logical next market?'], in: ['Onze fabriek in Querétaro wil machines leveren aan Nederlandse klanten. Waar moeten we aan voldoen?', 'Our factory in Querétaro wants to supply machines to Dutch customers. What must we comply with?'] },
      trade: { out: ['Wij zijn een groothandel in woonproducten en willen verkopen in Mexico. Wat komt daarbij kijken?', 'We are a homeware wholesaler and want to sell in Mexico. What does that involve?'], in: ['Wij maken keramiek in Puebla en willen leveren aan Nederlandse winkels. Hoe pakken we dat aan?', 'We make ceramics in Puebla and want to supply Dutch retailers. How do we approach this?'] },
      water: { out: ['Wij verwerken industrieel afval tot grondstof. Is daar in Mexico vraag naar?', 'We turn industrial waste into raw materials. Is there demand for that in Mexico?'], in: ['Wij maken filterinstallaties in Guadalajara. Wat is er nodig om die in Nederland te verkopen?', 'We make filtration systems in Guadalajara. What is needed to sell them in the Netherlands?'] },
      health: { out: ['Wij leveren beeldvormende apparatuur voor klinieken. Hoe komen we binnen in Mexico?', 'We supply imaging equipment for clinics. How do we enter Mexico?'], in: ['Wij maken medische hulpmiddelen in Tijuana. Hoe krijgen we toegang tot Nederland?', 'We make medical devices in Tijuana. How do we gain access to the Netherlands?'] },
      tech: { out: ['Wij automatiseren productielijnen. Waar zitten onze klanten in Mexico?', 'We automate production lines. Where are our customers in Mexico?'], in: ['Wij maken elektronica in Jalisco en zoeken een Nederlandse partner. Waar beginnen we?', 'We make electronics in Jalisco and are looking for a Dutch partner. Where do we begin?'] }
    }
  };

  /* Laag 2: de keuzes die in een adviestraject op tafel komen, [vanuit, naar] */
  var ADVICE = {
    agri: [['Welke regio en welke teelt eerst: waar is de vraag groot en de logistiek haalbaar?', 'Which region and crop first: where is demand high and logistics feasible?'], ['Welke producten en welk seizoen passen bij de vraag van Nederlandse afnemers?', 'Which products and season match demand from Dutch buyers?']],
    energy: [['Rechtstreeks meedoen aan projecten, of leveren aan partijen die al zijn geselecteerd?', 'Join projects directly, or supply parties that have already been selected?'], ['Eerst certificeren voor de hele EU, of starten met één Nederlandse projectpartner?', 'Certify for the whole EU first, or start with one Dutch project partner?']],
    industry: [['Verkopen via een distributeur, of service en onderdelen dicht bij de klant organiseren?', 'Sell through a distributor, or organise service and parts close to the customer?'], ['Een eigen importeur kiezen, of samenwerken met een Nederlandse machinebouwer?', 'Appoint your own importer, or partner with a Dutch machine builder?']],
    trade: [['Eén grote afnemer, een lokale importeur of online verkoop: welke route past bij je marge?', 'One large buyer, a local importer or online sales: which route fits your margin?'], ['Voorraad in Nederland aanhouden, of per bestelling verschepen?', 'Hold stock in the Netherlands, or ship per order?']],
    other: [['Welke opdrachtgever of partner geeft je in dit land de eerste referentie?', 'Which client or partner will give you your first reference in this country?'], ['Welke Nederlandse partner opent de deur naar je eerste klant?', 'Which Dutch partner opens the door to your first customer?']]
  };

  /* Aanbeveling bij die keuze: algemene denkrichting, geen feiten over een markt. [vanuit, naar] */
  var RECOMMEND = {
    agri: [['Kies één regio en één teelt als startpunt. Toets de vraag bij twee of drie afnemers voordat je de logistiek vastlegt.', 'Choose one region and one crop as your starting point. Test demand with two or three buyers before you commit to logistics.'], ['Start met één product en één importeur, en stem het volume samen af op het seizoen.', 'Start with one product and one importer, and match the volume to the season together.']],
    energy: [['Begin als leverancier van een partij die al een project heeft. Zo bouw je een referentie op zonder zelf het projectrisico te dragen.', 'Start as a supplier to a party that already has a project. You build a reference without carrying the project risk yourself.'], ['Leg eerst vast welke Europese eisen gelden. Zoek daarna één Nederlandse projectpartner voor een eerste levering.', 'First establish which European requirements apply. Then find one Dutch project partner for a first delivery.']],
    industry: [['Start met een distributeur en leg vanaf het begin afspraken over service en onderdelen vast.', 'Start with a distributor and agree on service and parts from day one.'], ['Laat eerst je technische documentatie beoordelen en kies daarna wie als importeur optreedt.', 'Have your technical documentation reviewed first, then choose who acts as importer.']],
    trade: [['Begin met één afnemer en een beperkt assortiment. Reken de marge door met invoerrechten, transport en retouren.', 'Start with one buyer and a limited range. Calculate your margin including duties, transport and returns.'], ['Verscheep de eerste bestellingen rechtstreeks. Leg pas voorraad aan in Nederland als de afname voorspelbaar is.', 'Ship the first orders directly. Only build stock in the Netherlands once demand is predictable.']],
    other: [['Zoek een eerste opdracht die klein genoeg is om goed te leveren en zichtbaar genoeg om als referentie te dienen.', 'Look for a first assignment that is small enough to deliver well and visible enough to serve as a reference.'], ['Kies een partner die jouw doelgroep al bedient en begin met een afgebakende proef.', 'Choose a partner that already serves your target group and start with a defined pilot.']]
  };

  /* Laag 3: lokale kennis */
  var LOCAL = {
    '124': ['Plan afspraken enkele weken vooruit en wees op tijd. Behandel Canada niet als verlengstuk van de VS. Québec is uitgesproken Franstalig en vraagt om een eigen aanpak.', 'Schedule meetings several weeks ahead and be on time. Do not treat Canada as an extension of the US. Québec is strongly French-speaking and needs its own approach.'],
    '840': ['Resultaten tellen. Feiten en cijfers overtuigen, bescheidenheid wordt niet verwacht. Managers beslissen vaak zonder eerst hun team te raadplegen.', 'Results count. Facts and figures persuade, and modesty is not expected. Managers often decide without consulting their team first.'],
    '484': ['Spaans is de voertaal. Buiten het noorden is Engels minder gangbaar. Persoonlijke relaties, loyaliteit en vertrouwen wegen zwaarder dan een puur economische redenering.', 'Spanish is the working language, and English is less common outside the north. Personal relationships, loyalty and trust matter more than purely economic reasoning.']
  };

  return { COUNTRIES: COUNTRIES, SECTORS: SECTORS, AGREEMENTS: AGREEMENTS, OPP: OPP, FLOW: FLOW, REQ_IN: REQ_IN, REQ_OUT: REQ_OUT, STEP: STEP, Q: Q, ADVICE: ADVICE, RECOMMEND: RECOMMEND, LOCAL: LOCAL };
})();
