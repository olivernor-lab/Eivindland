# Eivindland

3D-kart over Sunnfjord og Nordfjord, fra 1:250 000 og helt inn til 1:250, laget som en app du legger på Hjem-skjermen på iPhonen.
Filene i denne mappen er hele appen. De må ligge på en nettadresse for at telefonen skal kunne legge den til som app. Oppskriften under bruker GitHub Pages, som er gratis.

## Slik får du appen på iPhonen

Regn med fem minutter. GitHub har engelsk tekst på knappene, så de står på engelsk her.

1. Logg inn på github.com. Trykk **+** øverst til høyre og velg **New repository**.
   Skriv `eivindland` som navn, la den stå på **Public**, og trykk **Create repository**.
2. På siden du kommer til, trykk lenken **uploading an existing file**.
   Marker alle filene i denne mappen (ikke selve mappen) og dra dem inn i nettleservinduet.
   Vent til alle er lastet opp, og trykk **Commit changes**.
3. Trykk **Settings** øverst, og **Pages** i menyen til venstre.
   Under **Build and deployment** velger du **Deploy from a branch**, deretter **main** og **/ (root)**, og trykker **Save**.
4. Vent et par minutter og last Pages-siden på nytt. Øverst står adressen, som blir
   `https://BRUKERNAVNET-DITT.github.io/eivindland/`.
5. Åpne adressen i **Safari** på iPhonen. Trykk Del-knappen, velg **Legg til på Hjem-skjerm** og trykk **Legg til**.

Nå ligger Eivindland som eget ikon, og åpner i full skjerm.

## Greit å vite

- **Adressen er åpen for alle som kjenner den.** Selve kartet inneholder ingenting privat.
  Stedene du legger inn, ligger bare på telefonen din. De havner på nettet først hvis du selv bruker
  «Last ned siden med stedene» og laster den fila opp her.
- **Uten dekning:** kart du har sett på i appen, blir liggende på telefonen. Se gjennom området hjemme, i de zoomnivåene du vil ha med.
- **Appen har sitt eget lager.** Steder du har lagt inn i Safari eller på maskinen, følger ikke med over i appen av seg selv.
  «Del stedene» lager en fil, og «Hent inn steder» leser den inn der du vil ha dem.
- **Ny utgave:** last opp de nye filene på samme måte (Add file, Upload files). Appen henter den nye utgaven neste gang den åpnes med nett, og bruker den fra gangen etter.
- **Posisjon:** første gang du trykker på siktet, spør iPhonen om appen får bruke posisjonen din.

## Filene

| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele kartet: kode, skrifter og tittel i én fil |
| `sw.js` | Holder appen og kartfliser lagret på telefonen |
| `manifest.webmanifest` | Navn, farger og ikon for Hjem-skjermen |
| `ikon-*.png` | Appikonet |
| `start-*.png` | Bildet som vises mens appen starter, ett per skjermstørrelse |

Kartgrunnlag: © Kartverket (kartdata og høydemodell, levert som fliser av Mapterhorn), flyfoto fra Esri World Imagery, berggrunn © NGU.
Kartmotor: MapLibre GL JS.
