# Concept A: Global Intelligence House

Een los ontwerpvoorstel op `/concept-a/`. De bestaande site verandert er niet door. De pagina's hebben `noindex`.

Het idee: een huis met drie deuren, Canada, de VS en Mexico. Een oordeel is een deur die verder of minder ver openstaat.

- `copy.mjs`: alle tekst, telkens `[Nederlands, Engels, Spaans]`
- `pages.mjs`: sjablonen van alle pagina's. Feiten per land en de zes plannen komen uit `../site/data.js` en `../site/plans.js`
- `example.mjs`: het uitgewerkte voorbeeld met bronnen
- `model.mjs`: de vaste regels achter de eigen scan. **Er is geen AI gekoppeld**; dit is de plek waar een AI-antwoord later in de plaats komt
- `site.js`, `style.css`: gedrag en vormgeving
- `world/`: het 3D-huis. `scene.mjs` (vlakken, zon), `stations.mjs` (camerastandpunten), `world.js` (weergave), `bake.*` (vooraf berekend licht)

Na een wijziging in tekst of vormgeving: `npm run a:build` en `npm run a:test`. Bij andere camera ook `npm run a:stills`, bij andere vlakken of zon eerst `npm run a:bake` (vereist een C-compiler en Python). Stills en test vereisen Playwright.

Zonder 3D (`?3d=0`, databesparing of geen WebGL2) toont elke scène een stilstaand beeld.
