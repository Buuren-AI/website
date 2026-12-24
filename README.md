# buuren.ai

Statische website van Buuren.AI. Nederlands op `/`, Engels op `/en/`.

- `public/` is de website (HTML, CSS, JavaScript). Geen build-stap.
- `public/assets/data.js` bevat alle teksten en feiten van de mini-demo (Canada, VS en Mexico), in twee talen. De bronnen worden buiten deze repo bewaard, want deze repo is openbaar.
- `public/assets/site.js` bevat de wereldbol en de bediening van de mini-demo. Er is geen live AI; alle antwoorden zijn vooraf opgesteld.
- `public/assets/vendor/amerikas.json` is de kaart (Natural Earth via world-atlas; Amerika's op 1:50m, de rest op 1:110m).
- `netlify.toml` vertelt Netlify dat `public/` de map is die online gaat.
- De wachtlijst werkt met Netlify Forms (formulieren `wachtlijst-nl` en `waitlist-en`).
- Lettertype Inter staat lokaal in `public/assets/fonts/` (geen externe verzoeken).

Lokaal bekijken: `cd public && python3 -m http.server 8080` en open http://localhost:8080.

Werkwijze: elke wijziging via een branch en pull request. Netlify maakt per pull request een preview; `main` is live.

## Hosting

Netlify, gekoppeld aan deze repo. Instellingen: build command leeg, publish directory `public` (staat ook in `netlify.toml`).
Domein buuren.ai via externe DNS bij Dynadot (A `@` naar 75.2.60.5, CNAME `www` naar het Netlify-adres).
