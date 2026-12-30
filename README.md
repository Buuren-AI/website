# buuren.ai

De website van Buuren.AI, in het Nederlands (`/`) en Engels (`/en/`). Gebouwd met [Astro](https://astro.build): de pagina's zijn gewone html-bestanden, met alleen JavaScript waar iets beweegt (demo, formulier, menu).

**Werkwijze:** elke wijziging via een branch en pull request. Netlify maakt per pull request een voorbeeld. Wat op `main` komt, gaat live.

## Wat staat waar

| Wat | Bestand |
| --- | --- |
| Alle teksten | `src/i18n/nl.js` en `src/i18n/en.js` |
| De drie situaties in de demo | `src/data/scenarios.js` |
| Bedrijfsgegevens en bronnen | `src/data/company.js` |
| Adressen per pagina en taal | `src/i18n/index.js` |
| Kleuren, letters en opmaak | `src/styles/global.css` (kleuren staan bovenaan) |
| Pagina's en onderdelen | `src/views/` en `src/components/` |
| Logo | `public/logo.svg`, het aangeleverde bestand, ongewijzigd |

## Opdrachten

```
npm install
npm run dev       # bekijken tijdens het werk
npm run build     # bouwen naar dist/
npm test          # controleert teksten, links, demo, formulier, breedtes en toegankelijkheid (vereist Chrome)
npm run og        # deelafbeeldingen opnieuw maken na een wijziging in de hero, daarna opnieuw bouwen
npm run bundle    # één los html-bestand van de hele site in preview/
```

## Het ontwerp

Eén idee: werk is een doorlopende lijn door drie banen, mens (geel), samen (koraal) en AI (lichtblauw). Gebruik die drie kleuren alleen met die betekenis. Donkerblauw komt uit het logo. Lettertype: Onest, lokaal geladen.

## De wachtlijst

Het formulier heet `wachtlijst` en gebruikt Netlify Forms. De bevestiging verschijnt alleen als de server de aanmelding heeft aangenomen; anders krijgt de bezoeker een foutmelding.

Eenmalig in Netlify:

1. **Forms**: zet *form detection* aan en plaats de site opnieuw.
2. **Forms > Submission notifications**: voeg een e-mailmelding toe.
3. Doe één testaanmelding en controleer dat die onder Forms staat.

Liever een andere dienst? Zet `PUBLIC_WAITLIST_ENDPOINT` in Netlify op een adres dat een gewoon formulier (`application/x-www-form-urlencoded`) aanneemt en met status 200 antwoordt. Zet dat adres ook in `connect-src` en `form-action` in `netlify.toml`, en pas de privacyverklaring aan.

Er gaat geen automatische bevestigingsmail uit. Verwijder aanmeldingen die ouder zijn dan de termijn in de privacyverklaring (twee jaar na het laatste contact) en van mensen die zich afmelden.

## Uitbreiden

- **Taal erbij:** kopieer `en.js`, vertaal, voeg de taal toe aan `LOCALES`, `ROUTES` en `scenarios.js`, en maak een deelafbeelding.
- **Kennisomgeving:** nog niet gebouwd, omdat er nog geen artikelen zijn. Astro heeft er *content collections* voor; voeg dan `/kennis/` en `/en/insights/` toe aan `ROUTES`.
- **Statistieken:** er is geen analytics. Kom je daarop terug, kies dan een dienst zonder cookies en pas de privacyverklaring aan.

## Afspraken over de inhoud

- Het platform bestaat nog niet: schrijf in de toekomende tijd en houd *conceptbeeld* bij elk productbeeld.
- Geen prijzen, klanten, cijfers over resultaten of certificaten die er niet zijn. De test bewaakt een deel hiervan.
- De regels in de demo en op de pagina voor organisaties zijn nagekeken op 30 december 2026. Kijk ze opnieuw na als je ze aanpast.

## Hosting

Netlify, gekoppeld aan deze repo; instellingen staan in `netlify.toml`. Domein buuren.ai via externe DNS bij Dynadot (A `@` naar 75.2.60.5, CNAME `www` naar het Netlify-adres).
