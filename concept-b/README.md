# Concept B: Next-Generation Intelligence

Een los ontwerpvoorstel voor buuren.ai, naast de bestaande site. Niets hier raakt de site in `../public`. Alleen voorbeelden van pull requests tonen deze map (zie `netlify.toml`). **Niet samenvoegen zonder besluit.**

## Idee

Eén wereld van ongeveer 30.000 pinnen (telefoon: ongeveer 12.000) die op elke pagina een andere vorm aanneemt. Hoogte is kans. Kies een sector, budget of richting en het landschap verandert mee. De wereld blijft staan terwijl je tussen pagina's wisselt.

## Wat echt is

- Werkt: de 3D-wereld, het vaste rekenmodel, de vergelijkingen, de uitgewerkte voorbeelden met bronnen, drie talen.
- Prototype: de scan. De uitkomst komt uit een vast rekenmodel (`src/world/model.js`) en vooraf geschreven teksten. **Er is geen AI gekoppeld**; de getypte vraag telt niet mee.
- Ambitie: bewaking van aannames, dossier, abonnementen. Zie de pagina Platform.

Een AI koppelen: vervang `result()` in `src/site/demo.js` en haal de prototypelabels weg.

## Werken

    npm install
    npm run build     # teksten en code naar public/
    npm start         # http://localhost:8080
    npm test          # of een deel: npm test -- html home demo rest nl en es
    npm run stills    # na een andere camera of kleur: beelden zonder 3D, deelbeeld en iconen
    npm run map       # alleen als de landkaart verandert

De test en de beelden hebben Playwright met Chromium nodig.

| Map | Inhoud |
| --- | --- |
| `src/content` | alle teksten, telkens als [NL, EN, ES], en de bronnen |
| `src/world` | pinnenveld (WebGL2, zonder 3D-bibliotheek), vormen, camera's, rekenmodel |
| `src/site` | gedrag, demo en stijl |
| `src/tools` | bouwen, test, beelden, kaart |

Adres met `?3d=0` toont de versie zonder 3D. Die verschijnt ook vanzelf zonder WebGL2 of met databesparing. Wie minder beweging wil, ziet stilstaande beelden. Zonder script blijven de teksten op de sitepagina's leesbaar.

## Voor een eventuele opening

- Feiten nalopen: data en bedragen zijn bekeken op 26 en 27 december 2026.
- Spaans laten nalezen, formulieren per taal proberen, snelheid meten op een echte telefoon.
