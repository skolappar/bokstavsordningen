# Bokstavsordningen – alfabetet och alfabetisk ordning

Bokstavsordningen – alfabetet och alfabetisk ordning is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://bokstavsordningen.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/bokstavsordningen

> Alfabetet och alfabetisk ordning i svenska åk 1–3: orden ligger i en låda och barnet trycker på det ord som kommer först, så byggs hyllan i bokstavsordning. Tre nivåer (olika första bokstav, samma första bokstav, å ä ö efter z), förinspelad röst och förklaring efter varje runda.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Alfabetet och alfabetisk ordning i svenska åk 1–3: orden ligger i en låda och barnet trycker på det ord som kommer först, så byggs hyllan i bokstavsordning. Tre nivåer (olika första bokstav, samma första bokstav, å ä ö efter z), förinspelad röst och förklaring efter varje runda.

![Bokstavsordningen – alfabetet och alfabetisk ordning](public/kort.png)

**Spela:** https://bokstavsordningen.skolappar.org · **På Skolappar:** [skolappar.org/app/bokstavsordningen](https://www.skolappar.org/app/bokstavsordningen) · öppen källkod (MIT)

## Om appen

Bokstavsordningen tränar alfabetet och alfabetisk ordning – svenska åk 1–3 (SV.1-3.1.7).

Orden ligger som kort i en låda och alfabetet står högst upp som hjälp. Barnet trycker på det ord som kommer först i bokstavsordning, och ordet flyttar upp på hyllan. Fortsätt tills hela hyllan står i ordning: då tänds stjärnan och en förklaring säger vilken ordning orden fick och varför.

Nivå 1 har tre ord som börjar på olika bokstäver, så att första bokstaven räcker. Nivå 2 har tre ord som börjar på samma bokstav – då måste eleven jämföra andra bokstaven. Nivå 3 har fyra ord och blandar in å, ä och ö, som kommer efter z i det svenska alfabetet. 15 rundor, fem per nivå, en stjärna per runda utan fel.

Varje tryck rättas direkt: rätt ord flyttar upp, fel ord studsar tillbaka med en uppmaning, och efter två fel pulserar rätt ord. Varje ord läses upp när barnet trycker på det, så appen går att spela även innan man läser flytande. All text skrivs också ut på skärmen, så den fungerar med ljudet avstängt.

Rösten är inläst i förväg (omni) och det finns ingen webbläsartalsyntes i koden. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Bokstavsordningen följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 1–3 – Läsa och skriva:** Alfabetet och alfabetisk ordning. (SV.1-3.1.7)

## Om Skolappar

Bokstavsordningen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Bokstavsordningen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
