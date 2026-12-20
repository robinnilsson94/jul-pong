# 🎄 Jul-Pong

Ett juligt Pong-spel byggt med ren **HTML5 Canvas**, **CSS** och **vanilla JavaScript** (helt utan externa ramverk eller byggsteg), där du spelar med en 3D-glaskula istället för boll och polkagrisar som paddlar.

## ✨ Funktioner
- **4 spelvarianter:**
  - 🎄 **Klassisk** — Traditionell jul-pong med en roterande 3D-julkula.
  - 🎁 **Power-ups** — Fånga lysande julklapps-orbs på isen (*❄️ Djupfrys, ⚡ Superskott, 📏 Jättepolkagris, 🎄 Extra julkula, 🌫️ Snöstorm, 🔀 Glögg-yra*).
  - ✨ **Multikula** — Upp till 4 julkulor i spel samtidigt.
  - 🏆 **Jul-turnering (Boss-läge)** — 4 omgångar mot *🧝 Nissen → ⛄ Snögubben → 🦌 Rudolf → 🎅 Jultomten (Final)*.
- **Anpassningsbara submenyer:** Välj exakt vilka power-ups och vilka miljöeffekter (*🌌 Norrsken, 🛷 Tomtens släde, ⛄ Snögubbe på isen, 💥 Krossbar julkula, 🔥 Julfeber*) som får ske.
- **Ljud & Julmusik (100% Web Audio API):**
  - 5 valbara jullåtar (*Bjällerklang, We Wish You a Merry Christmas, Stilla Natt, Deck the Halls* samt *Julmix*) med speldosa/celesta, bas och bjällror.
  - Fysiskt modellerad 3-formants tomteröst (*"Ho! Ho! Ho!"*) med stugreverb när Jultomten gör mål, samt förvånade reaktioner när du gör mål på honom.
- **Rekord & statistik:** Sparas automatiskt i `localStorage` (`julpong_stats_v1`), inklusive kulans hastighet i **km/h**.

---

## 🍎 Spela på Mac

Spelet kräver inga beroenden (`npm` behövs inte). Efter att du klonat repot:

```bash
git clone https://github.com/robinnilsson94/jul-pong.git
cd jul-pong
python3 -m http.server 8765
```

Öppna sedan **[http://localhost:8765](http://localhost:8765)** i valfri webbläsare (Safari, Chrome, Arc, Firefox).
*(Du kan även dubbelklicka på `index.html` direkt, men en lokal webbserver som `python3 -m http.server` rekommenderas för bästa ljud- och fontstöd.)*

### Kontroller
- **Spelare 1:** `W` / `S`, `↑` / `↓` (i 1-spelarläge) eller **mus / styrplatta / touch**
- **Spelare 2 (Lokalt 2P):** `↑` / `↓`
- **Pausa / Fortsätt:** `Mellanslag` eller `P`
- **Julmusik på/av:** `B`
- **Ljudeffekter på/av:** `M`
- **Meny:** `Esc`

---

## 🤖 Instruktioner för vidare utveckling (Antigravity handoff)

Den här sektionen är skriven så att **Antigravity** (t.ex. på Mac) direkt kan ta vid och bygga vidare utan att tappa kontext.

### Projektstruktur
| Fil | Ansvar |
| --- | --- |
| `index.html` | Semantisk HTML, topbar med poängtavla & låtväljare, spel-canvas (`960×560`), reaktions-toast (`#santa-toast`) samt startmeny med submenyer (`#menu-main-view`, `#submenu-powerups`, `#submenu-env`, `#submenu-stats`). |
| `style.css` | Vintertema, glasmorfism, 2-kolumns kompakt menylayout (`max-height: 96%` så allt får plats inuti spelplanen), animerade ljusslingor (`.bulb` + `.stage-wrap.julfeber`) och tomte-pratbubbla. |
| `game.js` | All spellogik, fysik, AI, Web Audio-syntes och Canvas 2D-rendering samlat i en IIFE. |
| `favicon.svg` | Julkula-ikon i SVG (även inbäddad som data-URI i `index.html`). |

### Arkitekturöversikt i `game.js`
1. **Konstanter & Teman:** `BAUBLE_THEMES` (5 glaskulafärger), `AI_CONFIG`, `TOURNAMENT_BOSSES` (4 bossar med individuella hastigheter och repliker), `POWERUP_DEFS` och `CHRISTMAS_SONGS`.
2. **`FestiveAudio` (Web Audio API):**
   - Sekvenserare för julmusik (`scheduleMusic`, `setSong`, `tempoMul` som höjs vid Julfeber).
   - `santaHoHoHo()`: 3-stavig fysiskt modellerad mansröst (egen `PeriodicWave` för glottal puls + aspirerat `"H"`-andetag + 3 parallella `/oʊ/`-formantfilter + `ConvolverNode`-stugreverb). Använd **inte** `speechSynthesis` som ersättning, då systemröster varierar mellan OS.
   - Övriga SFX: `paddleHit`, `wallHit`, `score`, `powerupFreeze`, `powerupBoost`, `superShotBlast`, `glassShatter`, `santaOops`, `snowmanBoing`, `win`.
3. **Rendering i två lager:**
   - `#snow-bg` (helskärm): `drawAurora()`, `updateAndDrawSleigh()` (släpper ibland bonusklapp i `powerups`/`tournament`), samt djuplagrad snö med bokeh.
   - `#game-canvas` (`960×560`): Förrenderad isyta (`iceCanvas` skapas en gång i `buildIceSurface()` för 60 FPS), dynamiska färgreflektioner, `drawSnowman()`, `drawPowerups()`, `drawCandyCanePaddle()`, `drawBauble(b)` (3D-projicerade stjärnor, Fresnel-kant, kaustik), `drawGlassShards()`, `drawParticles()`, `drawBlizzardOverlay()`, `drawFloatTexts()` och `drawPowerupHUD()`.
4. **Speltillstånd & konfigurerbarhet:**
   - `state` styr `mode` (`'1p' | '2p'`), `variant` (`'classic' | 'powerups' | 'multiball' | 'tournament'`), `phase`, `feverActive` m.m.
   - `baubles[]` är en array så både 1-kula, `extraBall` och `multiball` delar samma fysikloop (inklusive Magnus-skruv).
   - `enabledPowerups` och `enabledEnv` styrs av kryssrutorna i submenyerna.
   - `stats` persisteras i `localStorage` under nyckeln `julpong_stats_v1`.

### Riktlinjer vid vidare utveckling
- **Håll spelet beroendefritt** (ingen bundler krävs) så det alltid går att starta direkt med `python3 -m http.server` eller öppna i webbläsaren.
- **Svenskt gränssnitt:** Alla menyer, knappar, power-up-texter och repliker ska vara på naturlig svenska.
- **Kompakt meny:** Nya inställningar bör läggas i egna submenyer (samma mönster som `#submenu-powerups` / `#submenu-env`) så huvudmenyn alltid ryms inuti canvasen utan att klippas.
- **DOM-ID-kontroll:** Alla `document.getElementById(...)` i `game.js` måste matcha ID:n i `index.html`.
- **Förslag på framtida idéer:**
  - Ljudvolymreglage för musik/SFX separat.
  - Fler upplåsbara julkule-mönster (t.ex. polkagris-kula, snöglob, guldstjärna) baserat på `stats.wins` / `stats.tournamentsWon`.
  - Online- eller Bluetooth-stöd / gamepad-stöd (`navigator.getGamepads()`).
  - Dag-/natt-växling eller fler banor (t.ex. *Tomtens verkstad* eller *Nordpolen*).
