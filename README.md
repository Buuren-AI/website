# buuren.ai

Statische website van Buuren.AI. Nederlands op `/`, Engels op `/en/`, Spaans op `/es/`. Per taal staat op `demo/` de AI-scan die je zelf samenstelt, met daaronder uitgewerkte voorbeelden.

**Nog niet openbaar maken.** De teksten zijn geschreven voor het moment dat alles werkt, zie [Voor de site opengaat](#voor-de-site-opengaat).

- `public/` is wat online gaat. Netlify bouwt zelf niets; het gebouwde resultaat staat in de repo.
- `src/` is de bron van de homepage: `site/` (teksten in `copy.js`, sectorinhoud in `data.js`, opmaak, gedrag) en `world/` (de 3D-wereld in three.js).
- `netlify.toml` vertelt Netlify dat `public/` de map is die online gaat.
- Het formulier werkt met Netlify Forms (formulieren `wachtlijst-nl`, `waitlist-en` en `lista-es`). De namen zijn van een eerdere versie en alleen intern zichtbaar. De bevestiging verschijnt alleen als Netlify de aanvraag heeft aangenomen.
- Lettertypen en three.js staan lokaal, er zijn geen externe verzoeken.

## De homepage aanpassen

1. `npm install`
2. Pas iets aan in `src/`. Bewerk de gebouwde pagina's (elke `index.html` in `public/`) niet met de hand, die worden overschreven.
3. `npm run build`, daarna `npm test` (vereist Playwright). De test kijkt ook of alles op de kaart binnen de kustlijn staat (`src/tools/landcheck.mjs`)
4. Verandert de kaart zelf (kustlijn, meren, plaatsen)? Pas `src/tools/geo.mjs` aan en draai `npm run geo` voor je bouwt.
5. Verandert er iets aan camera, licht of kaart? Dan ook `npm run stills`, zodat de stilstaande beelden kloppen. De deelafbeelding `public/assets/sea/og.jpg` is een schermbeeld van de eerste scène op 1200 bij 630, zonder menu en knoppen.

De site bestaat uit elf scènes, met onderin een vaste balk die laat zien waar je bent. De drie landen zitten samen in scène zeven (`#landen`). Een land, sector en richting staan in het adres, bijvoorbeeld `/#landen-mex-agri-out`; de taalwissel neemt ze mee. Oude links zoals `#mexico` blijven werken.

Zonder 3D (geen WebGL, databesparing of `?3d=0`) toont de site dezelfde reis met de beelden uit `public/assets/sea/still/`.

Handig: `src/world/story.js` bevat per scène het licht, de kleuren en de camera. De kleurstelling heet "Blauwe avond"; de kleuren van knoppen en vlakken staan bovenaan `src/site/style.css`. `npm run geo` maakt de kaartdata opnieuw. `src/tools/pageshot.mjs` maakt schermbeelden per scène, `src/tools/demoshot.mjs` van de hele route door de demo (vereist Playwright).

Lokaal bekijken: `cd public && python3 -m http.server 8080` en open http://localhost:8080.

Werkwijze: elke wijziging via een branch en pull request. Netlify maakt per pull request een preview; `main` is live.

## Talen

Elke tekst in `copy.js`, `data.js`, `plans.js` en `scan.js` is een rijtje `[Nederlands, Engels, Spaans]`; `LANGS` bovenaan `copy.js` bepaalt per taal het adres, het formulier en de handelsrichting die klaarstaat. Verandert een feit, pas dan alle drie aan: de test vergelijkt jaartallen en percentages. De bedank-, privacy- en 404-pagina's worden per taal met de hand bijgehouden.

## De demo

De demo draait in dezelfde 3D-wereld als de homepage (`src/site/demo.js`). Zelf samenstellen staat centraal:

1. **Samenstellen**: de bezoeker typt een vraag (op de homepage of in de demo) en kiest doel, richting, landen en sector.
2. **Onderzoek**: de stappen worden afgevinkt en het oordeel verschijnt per land op de kaart.
3. **Uitkomst**: een oordeel per land (`oord` in `copy.js`), de eerste stap en wat de AI blijft volgen.
4. **Koersplan**: per land de details, onder de naam Handelsassistent (`answer.js`, en `src/world/pieces.js` voor de speelstukken langs de route).

De schermen van stap 1 tot en met 3 staan in `src/site/eigen.js`. **Er is nog geen AI gekoppeld**: `uitkomst()` geeft vaste tekst per land en sector uit `data.js` en `plans.js`, en gebruikt de getypte vraag niet. `PROEF` zet dat er in beeld bij. Wie de AI koppelt, vervangt `uitkomst()` door het antwoord van de AI in dezelfde vorm, voegt bronnen toe en haalt `PROEF` weg.

Onder het samenstellen staan de voorbeelden: de complete voorbeeldscan (`src/site/scan.js`) en zes uitgewerkte koersplannen (`src/site/plans.js`), alle met bronnen. Bovenin die bestanden staat welke feiten wanneer nagelopen moeten worden; de controledatum staat bij `eerlijk` in `scan.js` en `deepNote` in `copy.js`. De homepage toont drie van de zes; `start` in `LANGS` bepaalt welke keuzes per taal klaarstaan.

De keuzes staan in het adres (`/demo/?c=mex,can&s=agri&d=out&g=sell&v=scan` of `/demo/?c=mex&s=agri&d=out&v=plan`). De getypte vraag niet: die blijft in de browser (sessionStorage) tot iemand het formulier verstuurt.

## Voor de site opengaat

- De AI in de demo werkt echt, met bronnen bij elke uitkomst, en `PROEF` is weg.
- De bewaking werkt: aannames volgen en een bericht bij een verandering.
- De abonnementen (€ 99 en € 249) zijn te kiezen, te betalen en maandelijks op te zeggen, en de drie gratis vragen werken.
- De privacyverklaring (drie talen) noemt de AI-dienst en wat er met de getypte vraag gebeurt.
- De feiten in `plans.js`, `scan.js`, `data.js` en de landteksten in `copy.js` zijn opnieuw nagelopen.

## Hosting

Netlify, gekoppeld aan deze repo. Instellingen: build command leeg, publish directory `public` (staat ook in `netlify.toml`).
Domein buuren.ai via externe DNS bij Dynadot (A `@` naar 75.2.60.5, CNAME `www` naar het Netlify-adres).

## Vindbaarheid

- Titels, omschrijvingen en koppen staan in `copy.js`. De rode labels (`c2k`, `c3k`, `c6k`, `cdk`) horen bij de kop en noemen het onderwerp in gewone zoektaal.
- `/demo/` heeft een eigen hoofdkop en tekst. De rest van de site zit daar in een `<template>` en komt pas terug als de demo dichtgaat, zodat de twee pagina's niet hetzelfde zijn.
- `page.mjs` zet de bedrijfsgegevens als schema.org-gegevens in de pagina. Zet het platform en de prijzen er pas bij als ze echt te koop zijn.
- `public/sitemap.xml` en de kop van de privacypagina's worden met de hand bijgehouden.
- Het icoon staat als `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` en `icon-512.png` (logo voor zoekmachines) in `public/`. Verandert het, verhoog dan `?v=` in `page.mjs` en in de losse pagina's, anders blijven browsers het oude tonen.
