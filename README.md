# buuren.ai

Statische website van Buuren.AI. Nederlands op `/`, Engels op `/en/`. De demo van de Handelsassistent staat op `/demo/` en `/en/demo/`.

- `public/` is wat online gaat. Netlify bouwt zelf niets; het gebouwde resultaat staat in de repo.
- `src/` is de bron van de homepage: `site/` (teksten in `copy.js`, sectorinhoud in `data.js`, opmaak, gedrag) en `world/` (de 3D-wereld in three.js).
- `netlify.toml` vertelt Netlify dat `public/` de map is die online gaat.
- De wachtlijst werkt met Netlify Forms (formulieren `wachtlijst-nl` en `waitlist-en`).
- Lettertypen en three.js staan lokaal, er zijn geen externe verzoeken.

## De homepage aanpassen

1. `npm install`
2. Pas iets aan in `src/`. Bewerk de gebouwde pagina's (`index.html` in `public/`, `public/en/`, `public/demo/` en `public/en/demo/`) niet met de hand, die worden overschreven.
3. `npm run build`

Handig: `src/world/story.js` bevat per zeebeeld het licht, de kleuren en de camera, `src/world/globe.js` de wereldbol. `npm run geo` maakt de kaartdata opnieuw. `src/tools/shots.mjs` maakt schermbeelden van de site en de demo (vereist Playwright).

Lokaal bekijken: `cd public && python3 -m http.server 8080` en open http://localhost:8080.

Werkwijze: elke wijziging via een branch en pull request. Netlify maakt per pull request een preview; `main` is live.

## De demo

`src/site/demo.js` is het werkscherm (keuzes, plan, vergelijking), `src/site/answer.js` zoekt de vooraf geschreven inhoud op. Er zit geen live AI in.

## Tijdelijk: de getekende versie

`public/getekend/` en `public/assets/getekend/` zijn een bevroren kopie van de eerdere, getekende versie (commit 7bfaa74), alleen om te vergelijken. Verwijder beide mappen zodra er gekozen is.

## Hosting

Netlify, gekoppeld aan deze repo. Instellingen: build command leeg, publish directory `public` (staat ook in `netlify.toml`).
Domein buuren.ai via externe DNS bij Dynadot (A `@` naar 75.2.60.5, CNAME `www` naar het Netlify-adres).
