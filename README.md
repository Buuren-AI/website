# buuren.ai

Statische website van Buuren.AI. Nederlands op `/`, Engels op `/en/`, Spaans op `/es/`. De site draait om één AI-tool voor zaken tussen Nederland en Mexico, met twee delen: de Kansenscan (is er een kans, en waar?) en de Handelsassistent (hoe pak je het aan?). Strategisch advies is de stap erna. Per taal staat de demo op `demo/`.

**Nog niet openbaar maken.** De teksten zijn geschreven voor het moment dat alles werkt, zie [Voor de site opengaat](#voor-de-site-opengaat).

- `public/` is wat online gaat. Netlify bouwt zelf niets; het gebouwde resultaat staat in de repo.
- `src/` is de bron van de homepage: `site/` (teksten in `copy.js`, sectorinhoud in `data.js`, opmaak, gedrag) en `world/` (de 3D-wereld in three.js).
- `netlify.toml` vertelt Netlify dat `public/` de map is die online gaat.
- Het formulier werkt met Netlify Forms (formulieren `wachtlijst-nl`, `waitlist-en` en `lista-es`). De namen zijn van een eerdere versie en alleen intern zichtbaar. De bevestiging verschijnt alleen als Netlify de aanvraag heeft aangenomen.
- Lettertypen en three.js staan lokaal, er zijn geen externe verzoeken.

## De homepage aanpassen

1. `npm install`
2. Pas iets aan in `src/`. Bewerk de gebouwde pagina's (elke `index.html` in `public/`) niet met de hand, die worden overschreven.
3. `npm run build`, daarna `npm test` (vereist Playwright). De test kijkt ook of elke pin op het land staat en of het schip en de vaarroute op zee blijven (`src/tools/landcheck.mjs`)
4. Verandert de kaart zelf (kustlijn, meren, plaatsen)? Pas `src/tools/geo.mjs` aan en draai `npm run geo` voor je bouwt.
5. Verandert er iets aan camera, licht of kaart? Dan ook `npm run stills`, zodat de stilstaande beelden kloppen. De deelafbeelding `public/assets/sea/og.jpg` is een schermbeeld van de eerste scène op 1200 bij 630, zonder menu en knoppen.

De site bestaat uit elf scènes, met onderin een vaste balk die laat zien waar je bent. De kaart van Mexico is scène zeven (`#mexico`). Sector en richting staan in het adres, bijvoorbeeld `/#mexico-agri-out`; de taalwissel neemt ze mee. Oude links zoals `#landen-mex-agri-out` en `#aan-boord` blijven werken (`OLD` in `main.js`).

Zonder 3D (geen WebGL, databesparing of `?3d=0`) toont de site dezelfde reis met de beelden uit `public/assets/sea/still/`.

De 3D-wereld: `pins.js` maakt het land uit pinnen (hoogte volgt gebergte, steden en in Mexico de gekozen sector), `water.js` de zee en de lucht, `ship.js` het schip en `look.js` het gedeelde licht. Waar een sector in Mexico sterk is, staat met bron bij `SPOTS` in `story.js`; de hoogte laat zien waar een sector sterk is, niet hoe groot de kans is. Op een telefoon schuift het beeld vanzelf in de ruimte boven de tekst (`boven` in `main.js`).

Handig: `src/world/story.js` bevat per scène het licht, de kleuren en de camera. De kleurstelling heet "Blauwe avond"; de kleuren van knoppen en vlakken staan bovenaan `src/site/style.css`. `npm run geo` maakt de kaartdata opnieuw. `src/tools/pageshot.mjs` maakt schermbeelden per scène, `src/tools/demoshot.mjs` van de hele route door de demo (vereist Playwright).

Lokaal bekijken: `cd public && python3 -m http.server 8080` en open http://localhost:8080.

Werkwijze: elke wijziging via een branch en pull request. Netlify maakt per pull request een preview; `main` is live.

## Talen

Elke tekst in `copy.js`, `data.js`, `plans.js` en `scan.js` is een rijtje `[Nederlands, Engels, Spaans]`; `LANGS` bovenaan `copy.js` bepaalt per taal het adres, het formulier en de handelsrichting die klaarstaat. Verandert een feit, pas dan alle drie aan: de test vergelijkt jaartallen en percentages. De bedank-, privacy- en 404-pagina's worden per taal met de hand bijgehouden.

## Canada en de VS

De site richt zich nu alleen op Mexico; Canada en de Verenigde Staten staan er als "coming soon" bij (`straks` in `copy.js`). Komt er een land bij, dan krijgt `data.js` er een blok voor en wordt `LAND` in `choose.js` een keuze. De eerdere teksten en plannen voor beide landen staan in de geschiedenis van deze repo, tot en met commit ff40d87.

## De demo

De demo draait in dezelfde 3D-wereld als de homepage (`src/site/demo.js`). Zelf samenstellen staat centraal:

1. **Samenstellen**: de bezoeker typt een vraag (op de homepage of in de demo) en kiest richting, sector en doel.
2. **Onderzoek**: de stappen worden afgevinkt terwijl een scan over de kaart loopt.
3. **Uitkomst**: één oordeel over Mexico of Nederland (`oord` in `copy.js`), ook op de kaart, met de eerste stap en wat de AI blijft volgen.
4. **Koersplan**: het tweede deel van de tool, de Handelsassistent (`answer.js`): kans, tarief, eisen, aanbeveling en zakencultuur, met een baken per onderdeel langs de route.

De schermen van stap 1 tot en met 3 staan in `src/site/eigen.js`. **Er is nog geen AI gekoppeld**: `uitkomst()` geeft vaste tekst per richting en sector uit `data.js` en `plans.js`, en gebruikt de getypte vraag niet. `PROEF` zet dat er in beeld bij. Wie de AI koppelt, vervangt `uitkomst()` door het antwoord van de AI in dezelfde vorm, voegt bronnen toe en haalt `PROEF` weg.

Onder het samenstellen staan de voorbeelden: de complete voorbeeldscan (`src/site/scan.js`) en twee uitgewerkte koersplannen (`src/site/plans.js`), alle met bronnen. Bovenin die bestanden staat welke feiten wanneer nagelopen moeten worden; de controledatum staat bij `eerlijk` in `scan.js` en `deepNote` in `copy.js`. `start` in `LANGS` bepaalt welke keuzes per taal klaarstaan.

De keuzes staan in het adres (`/demo/?c=mex&s=agri&d=out&g=sell&v=scan` of `/demo/?c=mex&s=agri&d=out&v=plan`). De getypte vraag niet: die blijft in de browser (sessionStorage) tot iemand het formulier verstuurt.

## Voor de site opengaat

- De AI in de demo werkt echt, met bronnen bij elke uitkomst, en `PROEF` is weg.
- De bewaking werkt: aannames volgen en een bericht bij een verandering.
- De abonnementen (€ 99 en € 249) zijn te kiezen, te betalen en maandelijks op te zeggen, en de drie gratis vragen werken.
- De privacyverklaring (drie talen) noemt de AI-dienst en wat er met de getypte vraag gebeurt.
- Canada en de VS: is "coming soon" dan nog waar? Zo niet, haal `straks` weg.
- De feiten in `plans.js`, `scan.js`, `data.js` en de landteksten in `copy.js` zijn opnieuw nagelopen.

## Hosting

Netlify, gekoppeld aan deze repo. Instellingen: build command leeg, publish directory `public` (staat ook in `netlify.toml`).
Domein buuren.ai via externe DNS bij Dynadot (A `@` naar 75.2.60.5, CNAME `www` naar het Netlify-adres).

## Vindbaarheid

- Titels, omschrijvingen en koppen staan in `copy.js`. De kleine labels boven de koppen (`c2k`, `c3k`, `c6k`, `cdk`) horen bij de kop en noemen het onderwerp in gewone zoektaal.
- `/demo/` heeft een eigen hoofdkop en tekst. De rest van de site zit daar in een `<template>` en komt pas terug als de demo dichtgaat, zodat de twee pagina's niet hetzelfde zijn.
- `page.mjs` zet de bedrijfsgegevens als schema.org-gegevens in de pagina. Zet het platform en de prijzen er pas bij als ze echt te koop zijn.
- `public/sitemap.xml` en de kop van de privacypagina's worden met de hand bijgehouden.
- Het icoon staat als `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` en `icon-512.png` (logo voor zoekmachines) in `public/`. Verandert het, verhoog dan `?v=` in `page.mjs` en in de losse pagina's, anders blijven browsers het oude tonen.
