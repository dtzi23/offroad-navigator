# Off-road Navigator — Handleiding

## Wat doet de app?
Quad trip planner en GPS tracker als Progressive Web App (PWA). Op de laptop plan je een route en bekijk je off-road wegen. Op de telefoon volg je de route live met GPS tracking — inclusief **turn-by-turn navigatie met gesproken aanwijzingen**, een **rondje-generator** en een **thuis-knop**.

---

## App openen

**Lokaal (alleen op de laptop):**
- `http://localhost:8009/OFF-ROAD-NAVIGATOR.html`

**Online (telefoon, GPS vereist HTTPS):**
`https://dtzi23.github.io/offroad-navigator/`

**Installeren op telefoon:**
Ga naar de GitHub Pages URL in Safari → Deel → Zet op beginscherm. Open de app daarna één keer mét internet via het icoon, dan werkt hij ook offline.
Stond er al een oud icoon, verwijder dat dan eerst. Op een iPhone kan het icoon een eigen opslag hebben: stel je thuislocatie dan in de app van het icoon in.

---

## Tab: Planning (laptop)

### Off-road overlay (standaard geladen)
Bij het opstarten worden automatisch **58 off-road wegen** in de Achterhoek geladen, gekleurd op rijdbaarheid:

| Kleur | Betekenis |
|-------|-----------|
| 🟢 Groen | `highway=track` — voertuigspoor, geschikt voor quad |
| 🟠 Oranje | `highway=path/footway` — voetpad, twijfelachtig voor quad |
| 🔴 Rood | `access=no/private` — verboden toegang |
| ⬜ Grijs | Overige wegen |

**Overlay knoppen (verschijnen na laden):**
- **👁 Overlay verbergen/tonen** — overlay aan/uit schakelen
- **🎯 Zoom naar data** — kaart inzoomen op de overlay

### Zandwegen importeren
Upload extra GPX of GeoJSON bestanden (bijv. Overpass Turbo exports):
1. Klik **📁 Upload GPX/GeoJSON** of **sleep een bestand op de kaart**
2. Het bestand wordt automatisch verwerkt en ingekleurd
3. GPX wordt automatisch omgezet naar GeoJSON (geen conversie nodig)
4. Overpass-exports: punten worden automatisch gefilterd, alleen wegen zichtbaar
5. Kaart zoomt automatisch naar de geüploade data

### Route plannen
1. Klik op het **potlood-icoon** linksboven op de kaart (Leaflet Draw)
2. Klik op de kaart om waypoints te plaatsen
3. Dubbelklik om de route af te sluiten
4. De **Route afstand** in de sidebar update automatisch

Klik **Wissen** om de huidige route te verwijderen.

### Trips beheren
| Knop | Functie |
|------|---------|
| 💾 Opslaan | Sla route op in de browser (localStorage) |
| 📂 Laden | Laad een eerder opgeslagen route |
| ⬇️ Export GPX | Download route als `.gpx` bestand |
| 📱 Deel via QR | Genereer QR-code om route naar telefoon te sturen |

### Route delen naar telefoon via QR
1. Teken een route op de laptop
2. Klik **📱 Deel via QR**
3. Scan de QR-code met je telefoon
4. De app opent op je telefoon met de route direct geladen
5. Druk op **▶ Start tracking** en rij

### Kaartlagen wisselen
Klik op het **lagenicoon** rechtsboven op de kaart:
- **OpenStreetMap** — standaard wegenkaart
- **Satellite** — satellietbeelden (Esri)

---

## Tab: Tracking (telefoon)

> ⚠️ **GPS vereist HTTPS** — gebruik de GitHub Pages URL, niet het lokale IP-adres.

### GPS tracking starten
1. Ga naar de **🎯 Tracking** tab
2. Tik **▶ Start tracking**
3. Geef toestemming voor locatie als de browser daarom vraagt
4. Jouw positie verschijnt als stip op de kaart
5. De gereden track wordt als lijn bijgehouden

### Stats
Linksonder op het scherm zie je live:
- **Afstand** — totaal gereden kilometers
- **Snelheid** — huidige snelheid in km/u

### Tracking stoppen
Tik **⏹ Stop tracking** — de track blijft zichtbaar op de kaart.

### Vergelijken met geplande route
Als je via QR een route hebt geladen, zie je beide lijnen over elkaar — de geplande route en de gereden track.

---

## Navigatie (telefoon) 🧭

> ⚠️ Navigatie heeft **internet** nodig (routeberekening via OpenStreetMap-servers) én **HTTPS** voor GPS.

### 🔍 Naar een bestemming navigeren
1. Ga naar de **🎯 Tracking** tab
2. Tik de **🔍 zoek-knop** (ronde knop rechts)
3. Typ een adres of plaatsnaam (bijv. "Groenlo") en tik **Zoek**
4. Kies de juiste bestemming uit de lijst
5. De route verschijnt als **groene lijn** op de kaart en de navigatie start direct
6. GPS tracking start automatisch mee

**Tijdens het rijden:**
- Bovenaan het scherm zie je de **volgende aanwijzing**: pijl, afstand en straatnaam
- Op ~300 m en ~50 m voor elke afslag hoor je een **gesproken aanwijzing** ("over 300 meter links afslaan naar Kemperjanshuisweg")
- Tik **🔊/🔇** om spraak aan/uit te zetten
- Tik **✖** in het navigatiepaneel om te stoppen
- Het scherm blijft automatisch aan tijdens navigatie
- Raak je meer dan 100 m van de route af, dan krijg je een waarschuwing (ook gesproken)

### 🔄 Rondje genereren
Wil je gewoon een stuk rijden zonder doel? Laat de app een rondrit maken:
1. Tik de **🔄 rondje-knop**
2. Vul het gewenste aantal kilometers in (1-200)
3. Tik **Genereer** — de app maakt een lus vanaf je huidige positie terug naar het startpunt
4. De werkelijke lengte kan iets afwijken (±20%); je ziet de echte afstand in de melding

### 🏠 Thuis-knop
1. Sta op je thuislocatie (of het punt waar je altijd start)
2. Tik in de sidebar (desktop) of via de Tracking-tab op **📌 Huidige locatie als thuis** — dit hoef je maar één keer te doen
3. Vanaf nu zie je de **🏠 knop** — één tik en je krijgt de route naar huis

### Waar loopt de route over?
De routeberekening gebruikt het **fietsprofiel** van OpenStreetMap: dat prefereert paden, tracks en rustige wegen boven autowegen — maar kan niet garanderen dat álles zandpad is. De **zandwegen-overlay** (groen/oranje) blijft onder de route zichtbaar, zodat je precies ziet welk deel over bekend zandpad loopt.

---

## Tips

- **Offline:** De app, de zandwegen en de kaartdelen die je eerder hebt bekeken werken zonder internet (de laatste 1500 kaartdelen worden bewaard). **Navigatie werkt niet offline** — routeberekening heeft internet nodig. Een al berekende route blijft wél zichtbaar bij signaalverlies.
- **GPS werkt niet:** Controleer of je de GitHub Pages URL gebruikt (HTTPS vereist voor locatie).
- **"Te druk op de routeserver":** De gratis OpenStreetMap-servers hebben een verzoeklimiet. Wacht 10 seconden en probeer opnieuw.
- **Geen spraak te horen:** Controleer of je telefoon niet op stil staat en of het 🔊-icoon actief is. iOS Safari vereist soms eerst één tik in de app voordat spraak werkt.
- **Safari cache:** Als de app na een update niet goed laadt, sluit alle tabbladen en open opnieuw.
- **Grote GPX-bestanden:** Routes met 100+ punten kunnen een langere QR-code genereren. Bij problemen: gebruik GPX export en importeer handmatig op de telefoon.
- **Meer gebieden toevoegen:** Upload extra Overpass Turbo GeoJSON exports via de Upload-knop. Meerdere overlays stapelen.

---

## Ideeënbank

Nieuwe ideeën voor de app vastleggen doe je via `ideeenbank.html`:

1. Open `http://localhost:8009/ideeenbank.html` in je browser
2. Vul titel, beschrijving, categorie en status in
3. Klik **Opslaan** — idee wordt bewaard in de browser
4. Gebruik **📋 Exporteer naar IDEAS.md** om een Markdown-overzicht te genereren
5. Kopieer en plak in `IDEAS.md`

Categorieën: Kaart & Overlay · Route plannen · GPS & Tracking · Mobiel · Data & Export · UI/UX · Overig

---

## Technische info

| Onderdeel | Details |
|-----------|---------|
| Hoofdbestand | `OFF-ROAD-NAVIGATOR.html` (~120KB, standalone) |
| Standaard overlay | 58 off-road wegen Achterhoek (ingebakken, 23KB) |
| Data opslag | Browser localStorage (per apparaat, `offroad_` prefix; thuislocatie: `offroad_home`) |
| Geocoding | Nominatim (nominatim.openstreetmap.org, gratis, geen API-key) |
| Routing | OSRM fietsprofiel (routing.openstreetmap.de) + Trip-service (router.project-osrm.org) |
| Spraak | Web Speech API (nl-NL, ingebouwd in browser) |
| Scherm-aan | Screen Wake Lock API (tijdens navigatie) |
| Kaartbibliotheek | Leaflet.js v1.9.4 + Leaflet.Draw v1.0.4 |
| GPX conversie | @tmcw/togeojson v5.8.1 |
| QR generatie | qrcodejs v1.0.0 |
| GPS | Browser Geolocation API (HTTPS vereist) |
| PWA | Service worker (offroad-shell-v5, offroad-tiles-v1) + manifest.json |
| Browser | Chrome of Safari (iOS 16+) |
| Ideeënbank | `ideeenbank.html` (localStorage: `ideas_offroad`) |
| GitHub Pages URL | https://dtzi23.github.io/offroad-navigator/ |
| GitHub repo | https://github.com/dtzi23/offroad-navigator |
