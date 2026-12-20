# buuren.ai

Statische website van Buuren.AI. Nederlands op `/`, Engels op `/en/`.

- `public/` is de website (HTML, CSS, één klein script). Geen build-stap.
- `netlify.toml` vertelt Netlify dat `public/` de map is die online gaat.
- De wachtlijst werkt met Netlify Forms (formulieren `wachtlijst-nl` en `waitlist-en`).
- Lettertype Inter staat lokaal in `public/assets/fonts/` (geen externe verzoeken).

Lokaal bekijken: `cd public && python3 -m http.server 8080` en open http://localhost:8080.

Werkwijze: elke wijziging via een branch en pull request. Netlify maakt per pull request een preview; `main` is live.
