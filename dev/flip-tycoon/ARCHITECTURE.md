# Curb Appeal: Property Tycoon — code guide

A single-file HTML game by Saffron Studio. `sh build.sh` joins everything into `index.html`
(about 5 MB, works offline). No frameworks, no build tools beyond Python.

## Folders

| Folder | What is in it |
|---|---|
| `src/` | All game code (22 JavaScript files) and `head.html` (page, styles, fonts) |
| `assets/` | `c3assets.js` (58 Kenney 3D models, CC0) and `three.classic.js` (three.js r188, MIT) with their licences |
| `tools/` | Helper scripts: audit, asset packing, three.js wrapping |
| `test/` | Browser tests (Playwright). `sh test/run_all.sh` runs the whole suite |
| `backups/` | Every released version (`vX.html`) and its sources (`vXsrc/`) |

## How the code fits together

All files are joined into **one script** in the order listed in `build.sh`. Later files extend
earlier ones with a *wrapper*: they keep the old function and add to it.

```js
const _sell = sell;              // keep the old one
sell = function(h, o){ _sell(h, o); /* extra behaviour */ };
```

So when you change a function, search all files for `_name` to see what else hooks into it.
There are 46 wrappers; the busiest are `queue`, `addStory` (3 each), `sell`, `startReno`,
`startBuild`, `startLegacy`, `shLegAsk` (2 each).

Rules that keep this safe:
- A `const` declared in a later file cannot be used at the top level of an earlier file (it does not
  exist yet). Use it only inside functions, or defer with `setTimeout`.
- Function declarations can be wrapped; `const` arrow functions cannot (use `let` if needed).
- Never replace a function without keeping the old one, unless the old copy is deleted
  (the audit tool reports leftovers).

## Files, in load order

| File | Holds |
|---|---|
| `engine.js` | Core data (neighbourhoods, house parts, levels), state `S`, save/load, buying, renovating, selling, weekly tick `nextWeek()` |
| `world.js` | Rival list, events, contracts, daily tip, backup codes |
| `build.js` | Land plots and construction (building types `BT`) |
| `deals.js` | More house stories, deals, design styles, crew problems, ambitions, dashboard |
| `ai.js` | The living city: unique city, director, Ava (the assistant), story arcs, seller personalities, gentrification, promises |
| `drama.js` | Duels, gallery, scenarios, legacy points, dramatic choices |
| `lmk.js` | 12 collectible landmarks (`lmkArt` is the only place that draws them) |
| `agents.js` | Independent rivals running real businesses |
| `buyers.js` | Buyer personas, viewings, counter offers, best and final |
| `devsale.js` | Setting your own price for buildings, investor haggling |
| `ux.js` | Banners and toasts |
| `clock.js` | Real-time clock (Pause/Play), `advanceWeek()`, real-time labels |
| `league.js` | Leagues City → Region → Nation → World, mega projects |
| `away.js` | Work and capped rent while the game is closed |
| `takeover.js` | Buying out a rival transfers their whole company |
| `deeds.js` | Golden Deeds (tiered achievements) and signature properties |
| `art.js` | House and building drawings (SVG) |
| `ui.js` | Sound, screens, sheets (pop-ups), click handling, `start()` boot |
| `cities.js` | Your cities: legacy and start-over keep old cities; switching |
| `empire.js` | City price ladder, moving money, rent sharing, hot market |
| `mind.js` | The city's mind: no-repeat lines (`pickNR`), rival memory (`rm`), Rich List reactions, assistant calibration (`avaCal`), fresher headlines |
| `acts.js` | Rivals act on memory: grudge targeting (`S.tgt`), joint ventures (`S.jv`), betrayal |
| `areas.js` | Neighbourhood stages (`S.ast`), investor influx (`S.influx`), protest choice, tip-offs, levy |
| `economy.js` | Economic cycles (`S.eco`): boom, recession, rate shock, tourism; warnings, effects on demand/offers/rent/lending |
| `hq.js` | Headquarters tiers (`S.hq`) with perks, business identity (`S.id`, `idM()` multipliers), HQ in 3D |
| `city3d.js` | 3D city view (loads three.js only when opened) |
| `home.js` | City as home screen: full-screen 3D layer (`#c3bg`), tabs as panels, camera centred in the visible band |
| `life.js` | Street life: cars (Kenney car kit) and people, door visits, 30 fps loop only while visible |
| `city.js` | City tab, market extras, staff, backups; ends by calling `start()` |

## Saved data (on the player's device)

| Key | Contents |
|---|---|
| `flip1` | The current game (`S`) |
| `flipCities` | Up to 12 other cities |
| `flipLegacy` | Legacy points and perks (shared by all cities) |
| `S.nr`, `S.rmem`, `S.avaCal` (inside `flip1`) | Line history, rival memory, assistant calibration |
| `flip3d` | `0` if the player chose the flat map |
| `flipErr` | Last error, for debugging |
| `ss_splash_seen` (session) | Studio splash already shown |

Old saves are upgraded by `mig()` in `engine.js`. Bump `GAME_VER` for every release; players then see
"What's new" (`shNews` in `ui.js`).

## Money shown vs money stored

Inside a city, all amounts are stored at "small town" scale. `money()` multiplies by the city's
price level (`cityK()`: 1, 3, 10, 30, 100). Moving money between cities converts by the ratio.

## Releasing a version

1. Copy the current `index.html` to `backups/vOLD.html` and `src/` to `backups/vOLDsrc/`.
2. Change code, bump `GAME_VER`, add a What's new card in `shNews`.
3. `sh build.sh`, then `sh test/run_all.sh` (all PASS).
4. Update the online game, copy to GitHub (`dev/flip-tycoon/`), update `PROGRESS.md`.

## Health checks

- `node tools/audit.js .` → unused functions, duplicate definitions, unused CSS classes.
- `node tools/overrides.js .` → functions fully replaced elsewhere (dead originals).
- `python3 tools/actions.py .` → buttons with no handler, handlers with no button.
- `python3 test/aisim.py 624 11,22,33 out.json` then `python3 tools/aistats.py out.json` → 12-year AI report: pacing, repetition, who speaks, assistant accuracy.
- `python3 test/fp.py out.json` → seeded 400-week run + every screen's text. Compare two builds to
  prove a clean-up changed nothing. (Timing in the browser makes about 1 run in 3 drift after
  week ~100, including on untouched code; compare against a few runs.)

## Undo switches

- 3D city: players tap **Map**; or build with `C3D=0 sh build.sh`.
- Any release: restore `backups/vX.html`.
