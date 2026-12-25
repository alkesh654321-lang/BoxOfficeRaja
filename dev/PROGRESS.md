# Saffron Studio: saved progress
Last saved: 20 December 2026. All three games are complete, tested and working.

## Where we are (read this first in a new chat)
- **Resale King: art upgrade COMPLETE** (v2.4): 11 images plus two 2×2 face grids = 13 customer faces and 5 characters.
- **Friday Release: art upgrade COMPLETE** (v2.5 to v2.7.1), plus the Cinemas profit-and-loss tab (v2.8).
- **Bank Boss: the only game without an art upgrade.** Suggested next step: same method (icon, title screen, characters such as the board, CFO and RBI governor, big moments such as Results Day). Send the owner an image list with prompts first, then add images one by one.
- How the art upgrades were done: the owner generates AI images from prompts I write (style words shared per game; 2×2 grids work well and I cut them). I compress to WebP, remove backgrounds where needed (`art/cutout.py`), and embed them as data URLs inside the single HTML file. I check every image for look-alikes of famous characters, real insignia and flags (they were fixed or replaced).
- Every game file is ONE self-contained HTML file. Work on a copy, back up first, test with the Playwright scripts in each `tests/` folder, update the online copy, then build the APK through GitHub Actions.

## Latest APKs (GitHub → Releases)
- Friday Release 2.8: tag `build-24`
- Bank Boss 2.3: tag `bank-build-3`
- Resale King 2.4: tag `car-build-3`
- Ready-to-play HTML copies: `dev/friday-release/FridayRelease-v2.8.html`, `dev/bank-boss/BankBoss-v2.3.html`, `dev/resale-king/ResaleKing-v2.4.html`

Owner: Alkesh (non-coder, builds games with Claude). Preferences for every future chat:
- Back up the old version before every change, so it can be undone.
- Give every update a version number and a "What's new" note.
- Explain things simply. Make games premium, professional, addictive and beautiful.
- No cheap ads: only an optional, closable rewarded "Sponsor break". No banners or forced full-screen ads.
- Use twisted names for real brands (cars, banks, companies) to avoid copyright and trademark issues.

## Saffron Studio (the studio)
- Name chosen: **Saffron Studio**. Logo: a saffron flower with "Saffron Studio" lettering, made by the owner with an AI image generator.
- Every game opens with the Saffron Studio screen: logo and "presents" only (the owner asked to remove the game name). It lasts about 2.6 s, is tap-to-skip, and shows once per app session (`sessionStorage` key `ss_splash_seen`).
- Files are in `studio/`:
  - `saffron-logo-original.png`: the original image from the owner (1254×1254, black background)
  - `saffron-logo-transparent.png`: full logo with a see-through background (for dark backgrounds only)
  - `saffron-logo-1024.png`: full logo on black, 1024×1024
  - `saffron-flower-transparent.png`, `saffron-icon-512.png`: flower only (Play Console developer icon is 512×512)
  - `logo-splash.webp`: small version used inside the games (72 KB)
  - `splash-template.html`: the opening-screen block. Paste it right after `<body>`. Nothing to change in it.
  - `test-splash.py`: checks the splash appears, disappears, can be skipped and gives no errors.
- **For a new game:** paste the splash template after `<body>` and give it its own `localStorage` save key.

## Games at a glance
| Game | Version | Play online | Android app ID | Save key |
|---|---|---|---|---|
| Friday Release: Studio Empire | 2.8 | https://claude.ai/artifact/XBcRwJBUvaUpqcs8ca6bjE | com.boxofficeraja.game | bor1 |
| Bank Boss: Banking Tycoon (was Bank Chairman India) | 2.3 | https://claude.ai/artifact/JRdtumfDem74H6khtUCGB7 | com.bankchairman.india | bank1 |
| Resale King: Car Dealer Tycoon (was Car Wala) | 2.4 | https://claude.ai/artifact/TNhvacZ8Xv2bwhxJ4wuxLk | com.saffronstudio.resaleking | pgb1 |

App IDs never change, even though the names did. That way installed apps update instead of installing twice.

## How the Android apps are built
- Repo: `alkesh654321-lang/BoxOfficeRaja`.
  - Friday Release lives in the root project (`app/`).
  - Bank Boss lives in `bank-android/`, Resale King in `car-android/`.
- Copy a game's built `index.html` to `<project>/app/src/main/assets/index.html`, update `APP_VERSION_NAME` in that project's `gradle.properties`, then push to `main`. GitHub Actions builds the APK and puts it on the Releases page:
  - `build.yml`: Friday Release, tags `build-N`
  - `bank.yml`: Bank Boss, tags `bank-build-N`, file `BankBoss.apk`
  - `car.yml`: Resale King, tags `car-build-N`, file `ResaleKing.apk`
- All three use the same fixed public test key (`debug.keystore`, password `android`), so new APKs install as updates.
- Toolchain: AGP 8.10.1, Gradle 8.11.1, compileSdk/targetSdk 36, minSdk 26, Java 17. Edge-to-edge insets and the predictive back gesture are handled in each `MainActivity.java`.
- App window background is `#070200`, the same as the splash, so app start has no colour flash.
- Commit messages with `[skip ci]` skip all builds.

## 1. Friday Release: Studio Empire (film studio tycoon), v2.3
Sources: `dev/friday-release/src`. Build with:
```
sh build.sh   # = cat part1.html part2.js ... part20.js part21.js part4.js > index.html
```

What each part holds:
- part1: styles and the Saffron splash
- part2: data, release(), saves
- part3: weekly tick, year end
- part4: screens, pop-ups, taps, start
- part5: portraits, studio levels
- part6: jodis, feuds, awards, events
- part7: OTT, distributors
- part8: cinemas, TV, app, park, school
- part9: genre mixing
- part10: experience
- part11: multi-starrers, contract films
- part12: tax, rivals, achievements, sounds
- part13: star roster
- part14: 210 cinema cities, 14 circuits
- part15: TV rights choice, Raja TV, auto movie nights
- part16: accounts (P&L, balance sheet, charts)
- part17: ads bridge (Sponsor break only), version (`GAME_VER`, `CHANGES`), Trade Paper
- part18: occupancy, partner deals
- part19: guided first film, franchises, release calendar and clashes, share poster
- part20: film wizard design, pinned film bar
- part27: Cinemas tab (v2.8). Empire sub-tab `UI.et='cin'` with `vCinemas()`: summary, best and weakest branch, Group by (tier, circuit, state, none) and Sort by (profit, loss, fullest, name) dropdowns, All/Profit/Loss filter, This year/Last year switch (`UI.cy`). Rows open the branch window (`bdet`), and circuits moved here. In part8 the Businesses cinema card now shows a button to this tab instead of the long list.
- part26: Empire pictures (v2.7). `EART` holds cin, tv, ott and park; `vEmp` is wrapped to put `empPic` above each business card (dimmed with a lock until owned), and `buyEmp` and the first `openBranch` show `empMoment`. The film school (`school`) was added in v2.7.1.
- part25: genre artwork (v2.6). `GA[genre]` holds a list of 2:3 artworks, set as CSS variables `--ga-<genre>`. `poster()` is wrapped to use the art, with star names on top and the title at the bottom; each film gets a variant, mirror and crop from a hash of its id. Genre tiles get the art through `.gtile[data-v=...]` CSS. Grids are cut with `art/slice.py`.
- part24: big moment pictures (v2.5). Premiere on the opening (`rel`) window, a cheering crowd on Hit+ results, an empty hall on flops, the awards stage on awards night. Done by wrapping `shRel`, `shFinal` and `shAwards`.
- part23: office art (v2.5). `officeArt(i)` shows the 4 office pictures (`OFFICE_ART`, crop offsets `OFF_T`). The studio name is warped onto the mega-studio tower sign (`HQ_SIGN`, `fitHQ` after each render). Used in the level card, the level-up window and the Research studio card (with a 'Next' teaser); `officeMoment` celebrates a move.
- part22: title screen (v2.5). `showTitle()` runs at start; the latest film's title goes on the cinema marquee (`.mqb`, auto-shrinks), and the title disappears on tap.
- part21: celebrations (v2.5). Canvas fireworks, confetti, coin shower, HOUSEFULL stamp, awards spotlights and crowd/dhol sounds. Hooked by wrapping `runReveal` for the `final` (film result) and `awards` (year review) windows; the strength follows the verdict.

A later `function` with the same name replaces an earlier one; `tests/dedup.js` removes the dead copies.

Tests (Python + Playwright) are in `dev/friday-release/tests`:
- `fuzz2.py`: random taps
- `old.py`: old saves
- `sim.py`: bot playthrough
- `acct.py`, `occ.py`, `deal.py`: economy audits
- `perf.py`: speed

Still to do before Google Play:
1. **Play upload key:** the safety check blocked creating it; add the secrets `KEYSTORE_B64` and `KEYSTORE_PASSWORD` yourself or ask again.
2. **Privacy page:** GitHub Settings → Pages → `main` /docs.
3. **Play Console account:** $25, then a closed test with 12+ testers for 14 days.
4. **AdMob:** App ID plus one Rewarded unit ID.

Launch kit: https://claude.ai/artifact/727Wri4WnBd4by2io6cWWA

## 2. Bank Boss: Banking Tycoon (bank tycoon), v2.2
Sources: `dev/bank-boss/src`. Build with:
```
cat p0.html p1.js p2.js p9.html > index.html
```
- p0: styles, page and Saffron splash
- p1: core engine
- p2: v2 features (Results Day, Boardroom, share card, `V2_VER` and `V2_NEW` = version and What's new)
- p9: closing tags

p2 wraps `preview`, `endQuarter`, `vDesk`, `sheetHTML`, `render` and `liveUpdate`. In-game the player is still called "Chairman": that's the role, not the game name.

Tests are in `dev/bank-boss/tests`: `fuzz.py`, `v2.py`, `perf.py`. No ads.

## 3. Resale King: Car Dealer Tycoon (used car dealer), v2.2
Source: `dev/resale-king/src/index.html` is the master file. Edit it directly; it's one file.
- `v2.js` and `v2.css` are the v2 additions already inside index.html, kept for reference:
  - "Bik gayi!" sale moment
  - Gaadi Album with 5 set bonuses (`S.alb`, `S.albDone`)
  - What's new, with `GAME_VER`
- `rename.py`: the list of twisted vehicle names (e.g. Maruti Swift → Maruto Swyft). Use the same style for any new vehicle.
- `cssmerge.py`, `dead.js`: code-cleaning tools.
- The player's in-game shop is called "Car Wala" by default and can be renamed in the Dukaan tab.
- The original v1 is in `backups/`.

Tests are in `dev/resale-king/tests`:
- `v2t.py`: sale moment, album, old save
- `rand.py`: 900 random taps
- `cmp.py`: pixel comparison before and after a change
- `play.py`, `look.py`: screenshots

Older Car Wala APKs used another app ID (`com.puranigaadi.bazaar`). Uninstall that old app; Resale King is a new install.

## Resale King art upgrade (done in v2.3 and v2.4)
The owner is sending AI images one at a time. Prompts were given for 11 images:
1 icon, 2 title background, 3 Munshi ji, 4 Raju mistri, 5 Uncle, 6 Aunty, 7 Sardar ji, 8 young guy, 9 rival dealer, 10 Colonel, 11 Mumbai port banner.
Style for all: "warm colourful flat illustration in a modern Indian poster style", portraits on plain light grey #E6E6E6.
- Done:
  - 1: icon. Car cut out onto a teal background; Android icon files are in car-android `drawable-*/ic_fg_art.png`.
  - 3: Munshi ji. Background removed (`art/cutout.py`); a face circle in his button and every `bust()`, and a big portrait in his advice window. Portraits live in `PORT` (name → face/full); add more people the same way.
  - 4: Raju mistri. Shows the inspection verdict (`rajuSays`), heads the repair bill, and appears on the "Hire Raju mistri" card.
  - 5–8: customers (uncle, aunty, sardar, young). `faceKey(name)` picks the face from the name; sellers get a big portrait in the car window (`bigBust`), and buyers a face circle on offers.
  - 9: rival dealer. Taunts on the Bazaar rival card (`rivalSays`); shown in grey after a buyout.
  - 10: Colonel, for Colonel Bedi, Thakur saheb and Collector Singhania. The real-looking army cap badge was painted over with a plain red patch, to avoid using official military insignia.
  - 11: Mumbai port banner at the top of the Import tab (`PORT_BG`).
  - Grid A (one 2×2 image, cut into four): South Indian gentleman `@south`, Gujarati businessman `@biz`, Goan lady `@goan`, college girl `@girl`. Grid B: shopkeeper bhai `@shop`, delivery rider `@rider`, driver `@driver`, and `Advocate Mishra` (lawyer, shown on the legal team card). v2.4 has 13 faces in total.
  - 2: title screen (`showTitle()`). The shop name is warped onto the painted signboard with `matrix3d`; the corners are in `BOARD` (measured on the 941×1672 picture).
- Fonts: built-in Liberation Sans + Inter was tried and UNDONE at the owner's request. Resale King keeps Teko + Hind from Google Fonts. The font files stay in `studio/fonts/` in case they're wanted later.
- Original images are kept in `dev/resale-king/art/`.

## Friday Release art upgrade (complete: v2.5 to v2.7.1)
- Phase 1:
  - Done: app icon (`dev/friday-release/art`, Android `drawable-*/ic_fg_art.png`, background `#2D0C3B`); celebration effects in code (part21).
  - Done: title screen (part22).
  - Done: offices grid (part23).
  - Done: big moments grid (part24).
- Phase 2: 22 genres (including Children's film `kid`) in 6 grids.
  - Done: grid 1 (act, rom, fam, com), grid 2 (thr, hor, soc, bio), grid 3 (spo, pat, myth, sci), grid 4 (dan, crm, mys, pol), grid 5 (mil, his, fan), grid 6 (sup, plus second versions of act, rom and com). The grid 5 Animation elephant was NOT used because it looks too close to a famous film elephant; it was replaced by a single tiger-cub image (`ani`). Patriotic, mythology, sci-fi and sports are never mirrored (`GA_NOFLIP`), so the tricolour order stays correct. Add a grid with `python3 art/addgrid.py grid.png g1,g2,g3,g4`; repeating a genre adds a variant.
  - Children's film (`kid`) added in v2.6.1 as a single image. All 22 genres now have art.
- Phase 3: Empire grid done in v2.7 (cinemas, Raja TV, Raja Play, theme park). The film school was added in v2.7.1. **The Friday Release art upgrade is COMPLETE.**
- Stars keep their code-drawn faces, because there are hundreds of unique stars.

## 4. Curb Appeal: Property Tycoon (v2.0, for US/EU/AU players)
Name: "Curb Appeal" (picked by Claude with the owner's full creative freedom; no game with that name found; easy to change). Old working title "Flip Street" was taken.
Sources: `dev/flip-tycoon/src` (head.html, engine.js, world.js, build.js, art.js, ui.js, city.js). Build with `sh build.sh` (adds the Saffron splash). Save key `flip1` (v1 saves migrate via `mig()`). Backups in `dev/flip-tycoon/` (v1.0 and v2.0 html).
- Loop: buy a run-down house (inspect, haggle, or bid at auction), plan the renovation for 9 parts, crews work week by week, then the before/after reveal, then sell or rent.
- v2.0 (`world.js`): 5 rivals (`RIVALS`: Okafor Twins, Dana Whitlock, Sophie Lindqvist, Victoria Vance, Big Rick Calloway). They mark listings (👀), buy them, counter your offers, bid at auctions, make offers on your houses, and grow on a Rich List (logistic growth to `cap`). Passing one shows a `pass` sheet.
- House stories (`STORIES`), lucky finds after renovations (`FINDS`), newspaper events ("The Curb Chronicle", `paper()`), 3 contracts at a time (`CT`, `cprog()`), an off-market tip once per real day (`dailyTip`), 6 staff with 3 levels (`STAFF`, wages `SAL`), area influence (`INFL`, adds 1/3/5% to offers), save backup codes.
- Construction (`build.js`): land plots from rank 2; 7 building types (`BT`) unlock by rank; 20% deposit, then weekly bills where the bank pays 55-65%; work pauses without cash. Finished: sell to an investor or keep for weekly income (hotel is seasonal). Buildings are drawn in code (`drawB`, `bldSVG`).
- City tab (`city.js`): skyline of your buildings, map with your pins and rival pins, Rich List, influence bars.
- v2.1 (`deals.js`): business opportunities (`dealsTick`, 7 kinds: billionaire mansion, buy-your-whole-empire offer, land bid, film shoot, chain buys your hotel/mall/office, paid metro tip-off, rival sells you a house), design styles with area trends (`DSG`, `S.trend`, locked at reno start, +5% on match), crew problems with an overtime choice (`crewRoll`), empire dashboard (`vDash`), buy out rivals at 2x their worth (`buyout`, `S.acq`, weekly income), 7 endgame Ambitions (`AMB`) up to 1 billion, 3 new stories (bunker, architect icon, protest).
- v2.2 Living City (`ai.js`): unique city per save (`S.city` name + price/demand mods, applied by `syncWorld()`), rivals picked 1 per tier from a pool of 10 (`RALL`, `RIVALS` = this save's 5), player profile + play style (`S.prof`, `pstyleK`, `favNB`), game director (`dirTick`: excitement `S.dir.ex` fed by a `queue` wrapper; `rescue` / `spotlight` / `challenge`), rival heat and nemesis (`S.heat`, `S.nem`, `heatAdd`, bidding wars `S.war`, personal taunts `nemTaunt`), seller personalities with memory and promises (`PERS`, `h.offended`, `h.prom`), gentrification and saturation (`S.gent`, `satur`, `offMod`), story engine with recurring cast (`S.cast`, `S.arcs`, `tell`, `storyTick`, `storyAct`: old friend, reporter, handyman, tenants, protégé, nemesis rumours), and the right-hand assistant (default name Ava, player can rename in welcome screen or Company: `S.asst.n`, `asN()`; the word "AI" is never shown to players; tips via `avaTips`, `evalDeal`, card on Market).
- v2.3 (`v23.js`): rival duels with bets (`S.duel`, `duelOffer/duelTick`, 4 kinds), makeover gallery (`S.gal`, Journal), starting scenarios (`SCEN`, `setScen`, Shark town = `S.hard`), legacy prestige stored outside the save in localStorage `flipLegacy` (`META`, `PERKS`, `lpts`, `startLegacy`), emergent links (finished buildings lift area prices and draw celebrity buyers; losing a house to a rival can open the lot next door), dramatic choices (heritage ruins = must-choose sheet `s.must`; Mr. Gray sabotage; historic register), economy fixes after 400-450 week bot runs: interest rate now mean-reverts to 6.5% (was drifting up to 11%), oversupply `supMul` (each extra building in an area within 26 weeks = -6%, floor -30%), busy builders `busyMul` (+8% cost per site already running). Bots reach Legend around weeks 190-360; most plateau at 45-95M; billion stays a long chase.
- v2.4 (`lmk.js`): 12 collectible landmarks (`LMK`, rarity `RAR` common/rare/legendary unlock by rank, 3 sets `SETS` of 4 = +20% income), listed one at a time (`S.lmkOn`, 6 weeks), rivals can grab them (`S.lmkHeld`) and resell after 40+ weeks, owned in `S.lmk` (value grows 0.15%/week, weekly income), collection grid in City, map icons. ART: emoji for now; replace only `lmkArt(k)` with images later.
- v2.5 (`agents.js`): INDEPENDENT RIVALS. The formula growth is replaced. Each rival has cash, debt, props (real house objects with st buy/reno/sale/rent), blds, profit, area scores (learning, EMA of ROI), log. Styles by id (`AGS`: wreck/land/design/lux/tycoon) set renovation plans (`agPlan`), keep/sell choices, building types (`AGBT`). Weekly `agTick`: interest, lifestyle spending (`life`, keeps each rival near their `cap`: soft logistic), renovations, sales (compete via `satur` + `rvListings`), rentals, off-market scouting, buildings (count in `S.bh` oversupply and lift areas), bankruptcy `agBust` (fire-sale houses go to the Market). The new `rivalsTick` handles market interest (👀), rival-vs-rival outbidding, and rivals winning expired auctions. External changes to `x.w` (events, bets, deals) are absorbed into cash via `wLast`. Tier deal caps `PCAP`. Rival profile shows real books and recent moves. Calibrated: at week 300 the tiers sit near 0.8M / 2.5M / 5M / 10-15M / 15-25M.
- v2.6 (`buyers.js`): REAL BUYERS. 7 personas (`BP`: family, professional, retirees, investor, artist, luxury, celebrity) weighted per area (`bpWeights`), each with component tastes, styles, needs (beds, one storey, size, luxury), story likes, price factor and patience. `bFit` gives 0-100 fit with likes/dislikes. Weekly viewings (`buyersVisit`, replaces the old random offer in `offersTick`) log reactions in `h.views`; offers carry a hidden max (`o.b.max`). Counter-offers (`counter`: accept, meet partway, or walk), best-and-final bidding wars (`bestFinal`), family letters (choosing them over a higher offer = influence + `S.stat.kind`). Makeover score before/after with 1-5 stars (`mkScore`, `vScore` in the reveal, stars in the gallery). Who-buys-here card in the plan screen (`vWhoBuys`). Area revival milestones (`S.rev`, 5 and 12 renovations, `revLv` speeds offers). Home screen: empire strip (`vEmpire`) and live news (`vLive`).
- v2.6.1 (`ux.js`) FIX for 'Next week not working': pop-up sheets used to cover the header, so a tap only closed the sheet. Now the header sits above the scrim (`--hh` = header height, scrim and sheet start below it), Next week from the header closes any open sheet and advances (must-choose sheets show a toast instead). Small events (paper, goal, infl, tip, lost, lmklost, landmark announcements, rival messages) are non-blocking banners (`BANNER`, `#bn`), tap to open. Sheet animation only plays on open (`UI.anim`). Hidden toasts no longer sit over the header.
- v2.7 (`devsale.js`): asking price for developments/land (`d.ask`, slider `#dpr`), multiple investor offers with hidden limits (`d.offs`, `devOffers` replaces `devOffer`, offers tagged with the dev state), counter-offers for investors (`devCounter`) and for every house offer incl. rivals/celebs (`counter` wrapper with `o.nb2`), week flash feedback (`weekFlash`). BUG FIXES: `dealText` built every deal text eagerly and crashed for players owning an empty plot (now lazy, one function per deal); right-hand tip crashed on finished buildings without offers; render and renderSheet are now guarded (a broken section shows a friendly message instead of freezing the screen), errors saved to localStorage `flipErr` (`reportErr`). Toasts now sit at the bottom.
- v2.7.1: promise tracking (`promLeft`, `promOn`, `promTag` in Portfolio list, `vProm` card in the house sheet, warnings in the sell sheet and offers, `promTick` celebrates a kept promise with +2 influence).
- v2.8 (`clock.js`): REAL TIME. requestAnimationFrame clock, speeds `SPD`=[pause,10s,4s,1.5s per week], starts paused on load, `clkBlocked()` stops time while any sheet is open, the app is hidden, or the splash shows. `advanceWeek()` is the single week step (also used by the +1 week button shown only when paused). Calendar `gDate()` (month + year), `dur()` shows weeks/months/years. Realistic durations: taskWk [1,1.75,2.5]; builds home 30, villa 50, apt 85, mall 100, hotel 104, office 150, tower 180 weeks (values raised ~10% to pay for longer capital); listings live 9 weeks, auctions 4, offers 5, plots 14, landmarks 12 (rivals resell after 80), duels 20/26 weeks, oversupply window 52 weeks; fewer events (.12), deals (.06, 10-week gap), stories (3-week gap); strike +3/+4 weeks, crew trouble +2. Bots: rank 3-5 by week 400 (~7 game years, roughly 1-2 hours of play at normal speed plus decision time).
- v2.8.1 (owner's choice): only Pause and Play (10 s per week). Removed fast-forward speeds, the +1 week button and every in-window Next week button. Tests step weeks with `advanceWeek()`.
- v2.8.2: every countdown also shows real play time (`rt(weeks)` uses SPD[1]=10 s per week, `rtc()` green chip, `dur()` = game time + real time, `wkT()`): builds, renovations, promises, landmarks, duels.
- v2.9: LEAGUES (`league.js`): City → Region → Nation → World (`S.lg`, `LG`, `LGT` 5 fictional tycoons per league). Hold #1 for 4 weeks (8 in World) to be promoted (`S.top1`, `promote`, `shLeague`). Tycoons start at 0.7-3.8x your net worth on arrival (`LGM`), grow logistically toward caps of 3-5x, fight back when you pass them. Mega projects: luxury community (Region), sports stadium + supertall skyscraper (Nation) via `t.lg` locks (`btLocked`), mega-plots. Header shows league rank. CREWS WORK WHILE AWAY (`away.js`): `save()` stamps `S.ts`; on load or return, renovations and builds advance by elapsed real time / 20 s, bills paid (`awayCatchUp`, `S.offline` skips crew trouble), Welcome back sheet first; market and rivals do not move. Reno time scales with house size (`sizeF`: 900 sq ft = 5 wks, 1600 = 7, 4500 = 16 for the same plan; rivals too). One game week = 20 s (`SPD[1]`). Money shows billions ($23.9B). Bots: Region at weeks ~460-490, still in Region at week 800.
- v2.9.1 (`takeover.js`): buyouts now transfer the rival's whole company (`xferCompany`: houses via `xferHouse` with state mapping, buildings via `xferBld` incl. sites in progress (+crews), cash, loans, held landmarks). `S.acq` entries get `xfer:1`, `val`/`inc` set to 0. Buyouts made before this version are settled on load (`retroXfer`) with a Takeover sheet. Example: Big Rick (6 houses, 1 site, $1.06M cash, $515k loans) bought for $5.2M → net worth +$7.7M.
- v2.9.2 FIX: rival agents stored their renovation cost in `h.rc`, which is the house ROOF COLOUR used by `houseSVG` → any house from a rival (takeovers, fire sales) crashed drawing (Portfolio showed 'Something went wrong'). Renamed to `h.rcost`; `repairAll()` on load and a `houseSVG` guard (`fixHouseCols`) restore missing/invalid colours.
- v2.9.3: rent while away (`away.js`): rentals, kept buildings and landmarks pay for min(weeks away, `rentCap()`) = 26 weeks, raised by property manager level to 39/52/78. Shown first on the Welcome back sheet.
- v3.0 GOLDEN DEEDS (`deeds.js`): 21 tiered achievements (`MS`, bronze/silver/gold = 1/2/4 deeds; `S.ms`, `msCheck` weekly; retro payout banner; old one-off list renamed Badges). Deeds only from medals (`deeds()` = earned − `S.deedsSpent`). 7 signature properties (`SIG`: pier 5 deeds/1h, golf 8/3h, opera 12/6h, palace 15/10h, eco 20/14h, island 25/18h, twin towers 35/24h) cost deeds + cash, built on the REAL clock (`S.sig[k].end` timestamps; checked in clkPaint, weekly and on return), unique perks (pier +5% Ocean prices, golf +5% Hillcrest offers via `offMod`, opera +5 influence everywhere, eco +10% rent, big incomes), count in net worth/income/away rent, map icons. New stats: bf, promKept, herRep, sabNo.
- v3.1 (2026-12-21): Living 3D city in the City tab. three.js r188 (MIT) wrapped as a classic script by tools/wrap3.py and stored as <script type=text/plain id=three-src>, loaded only when the 3D view opens. 58 Kenney CC0 models (city kits commercial/suburban/roads, from github.com/series-ai/jam-ready-assets via media.githubusercontent LFS) packed by tools/pack3d.py into c3assets.js. city3d.js: 6 districts on a 24x24 tile grid, growth density c3dens() from gentrification/revival/market/weeks, player/rival/landmark/signature props on lots with plates+pins, cranes, instanced meshes, real-clock day/night with window glow, touch orbit/pinch, tap to open sheets. UNDO: in-game Map toggle (localStorage flip3d), or `C3D=0 sh build.sh` builds without 3D; v3.0 sources in backups/v3.0src.
- v3.1.1: 3D sky follows GAME time (c3phase: one day per 2 game weeks, day 62%, night 22%); was device clock, which stuck at night for early-morning players. Paused = day.
- v3.2: cities.js 'Your cities'. Legacy and Start over archive the current save to localStorage flipCities (max 12, S.cid id). Company tab lists them; citygo sheet switches (archives current, loads target, runs awayCatchUp). S.legDone blocks a second legacy from the same city. User lost a v3.1 city to legacy before this; not recoverable.
- v3.3: empire.js. City ladder TIER k=[1,3,10,30,100], S.tier (+1 per legacy); money() display x cityK, internal economy unchanged. Rent share 25% of archived cities' weekly income (c.inc,c.k) added in nextWeek+weeklyIncome. Move money sheet 'move': tax-free 40k*(1+deals, max 12) internal/yr, plus 3x that at 30% tax; edits archived save JSON cash. Hot market: >3 buys in 8 wks -> +4% each (max 24%) on sellerFloor and new asks.
- v3.3.1: code audit + tidy. Layout now src/ assets/ tools/ tests/ + ARCHITECTURE.md; v23.js renamed drama.js. Removed dead code: issuesHit, canAfford, old Next-week and dsell handlers, 5 fully-replaced originals (rivalsTick, shRival, devOffer, buyout, vCities folded into their replacements), unused .focus CSS. Seeded 400-week fingerprint (tests/fp.py) identical before/after. save() now warns when storage is full. tests/run_all.sh: 18 tests.
- v3.3.2: signature properties: Portfolio section vSigMine (progress bar), tile states area/cash/ready (ready only with deeds+cash+area), shortfall note in sheet, one-per-week hint (S.sgHint) via news+toast when deeds suffice. Test tests/sigv2.py.
- v3.3.3: fix 'Plan renovation' crash in week 1 (S.trend empty until first trendTick; bug since v2.1, exposed by new legacy cities). trendInit() in fresh + vDesign. New tests/smoke.py opens every main sheet in fresh/legacy/mid-game/switched cities; tests/plan.py.
- v3.4: visual refresh 'evergreen & brass' (CSS block at end of head.html style): evergreen header gradient + skyline SVG ::after, frosted stat tiles, gold play/pause, soft card shadows (--sh), radius 18, tabular nums, SVG line icons in nav (T array in ui.js), sheet grab handle, frosted nav.
- v3.4.1: signature sheet (not started) had no exit when Build was disabled; added X (z-index above title) + Back. smoke.py now flags any sheet with no close control (NO-EXIT); sigx.py does real taps.
- v3.4.2: landmark on-sale sheet had no exit unless announced (s.ann); 'Maybe later' now always. Safety net in renderSheet: any non-must sheet (except story) without a .x close gets an auto X (.xauto). smoke.py covers all 12 landmarks x 3 states; sigx.py real taps landmarks too.
- v3.5: shStory is now a phone chat (ctop header, .bin bubbles staggered via --d, .sys narration, .ccard, .rbub replies). chatSplit() turns quoted speech into bubbles. Duel offers use duelChat(d) first-person lines + stake card. Old .story/.bub CSS removed. tests/chat.py.
- v3.6: mind.js. Measured with test/aisim.py (4 seeds x 624 wks) + tools/aistats.py. Repeat share 54-59% -> 31-39%; worst line 17-26x -> 7-11x; assistant estimate error 41% -> ~20% (avaCal learns actual/predicted, EMA, needs 3 flips). pickNR no-repeat pools (crew 20 lines, tenants, war, taunts, duel opener/closer, grace, headlines, dig finds). Rival memory S.rmem (steal, duelW/L, war, cocky/kind). rankTick: rivals message when you pass them / they pass you, voice per style; replies cocky (+heat) or kind (-heat, +influence).
- v3.7: acts.js. Grudge targeting: grudge=steal+1.5cocky+1.5duelW-kind >=3, 6%/wk after wk30, 30-wk global gap, rival marks (👀) 50% of listings in your busiest area for 12 wks; talk reply can shorten if kind>=1; score me/them, win -> +2 influence. Joint ventures: rival with kind>=1>cocky, heat<2, not nemesis, lv>=3, 6%/wk, stake min(10% NW x type k, 70% cash); 40-52 wk build; value 1.4x stake, 0.24%/wk income. Betrayal: steal/cocky to a partner -> 50% buyout at stake+5%. Sim (test/aisim_mix.py, random replies): 1-8 grudges, 0-3 ventures per 12 yrs.
- v3.8: areas.js. Stages Neglected/Early/Growing/Luxury at points 0/6/16/30 (start rust0 old4 maple7 lake8 hill17 ocean17); +1 per player reno (revAdd), +3 per finished build, +0.25 per rival take, +0.01/wk. Step up: bump 1.06, paper, 8-wk investor influx (25%/listing/wk rival marks). At 27 pts residents protest: lux (bump 1.08, -3 influence, 50% levy 1.5% of local holdings 8-24 wks later) / aff (cost 60% avg ask, bump 1.03, +4 influence, tip house every 6 wks) / later (3rd time -> lux). 3D density from stage. City tab Neighbourhoods card.
- v3.9: economy.js. S.eco calm->warn(3-5 wks, Ava chat + news hints + Market note)->active(12-24 wks)->calm(40-80 wks, first ~wk45). boom: +0.7%/wk prices, demand +.08, offers +3%, build costs +10%. rec: -0.7%/wk (70% of span), demand -.10, offers -4%, maxLoan x.82, creditLeft x.75, rent x1.1, 35%/wk bargain listing. rate: +2 pts over 5 wks, bargains. tour: ocean/lake +1%/wk, demand +.06 there, rent x1.12. Hooks: ecoDem in engine offer prob, ecoOff in offMod, ecoRent in rentMul. Old random boom/wobble events halved, off during cycles. Sim: 7-8 cycles/12 yrs, NW within ~5% of v3.8.
- v4.0: hq.js. HQ tiers S.hq 0-4 (need NW 0/120k/800k/6M/30M, cost 0/20k/150k/1.5M/10M): +1 listing/wk, offers +2%, credit +15%, offers +4% & Old Town influence every 8 wks; hqOff in offMod; HQ model in 3D Old Town (gold pin, tap -> Company). Identity S.id {flip: reno cost .9 & speed .88 via sizeF, rent: x1.12 via rentMul, dev: bCost .9 & bWeeks .88, comm: COMM devInc x1.18, inv: buyoutCost .85, acq/lmk income x1.15}; change once per 52 wks, fee 2% NW. Sheet hqid.
- APK: curb-android/ (copy of bank-android wrapper, package com.saffronstudio.curbappeal, evergreen/gold house icon, back closes non-must sheets via closeSheet, onResume runs awayCatchUp). Workflow .github/workflows/curb.yml builds on push to curb-android/** and releases curb-build-N. To update: copy flip/index.html to curb-android/app/src/main/assets/index.html, bump APP_VERSION_NAME, push.
- v4.1: home.js + life.js. 3D city is the home screen: canvas in fixed #c3bg behind #app (pointer-events pass through empty areas), City tab = spacer over city + details below, other tabs = panel (margin-top 22vh). Camera setViewOffset centres city in the visible band; labels hidden when dist<14; pixel ratio max 1.5; shadow map static (needsUpdate on rebuild/light). life.js: 22 Kenney cars (car kit packed into c3assets, multi-node merge in pack3d.py) on roads LX/LZ with turning + gap keeping; 70 instanced people on footpaths visit doors (com 30%, yours 45%, houses 7%), 30 fps rAF only while visible; reduced-motion = static. Nav: City first; new games start on City. APK 4.1.
- v4.1.1: area names in home mode are HTML pills (#c3lab, .c3l) positioned by projecting label points each frame (sharp); 3D sprites hidden in home mode; labels hidden when zoomed (dist<14) or outside visible band; pixel ratio cap 1.75.
- v4.1.2: money moves only from an earlier, smaller city (a legacy passed on the ladder); Start over no longer counts as a source; Move money screen lists only valid sources (xferSrc in empire.js).
- v4.1.3: renovation times longer (taskWk 2/3.5/5 weeks, sizeF exponent 1, clamp .6-3.2); first two levels start with 550-900 sq homes (genHouse); lucky finds and house stories recorded in h.finds and shown in the Hidden extras card (vSpecials, ui.js).
- v4.1.4: approving a renovation flies the camera to the house; a red tarp covers it while work runs and until unveiled (c3tarp, c3flyTo, c3unveil in city3d.js); finished work is unveiled in the city (tarp lifts, new building) replacing the before/after sheet; h.rv pending flag, h.unveiled done flag.
- 7 ranks (Legend at 25M). Bot (`tests/bot.py`): best run reaches rank 5 around week 220 and passes 4 rivals; Rick is the endgame.
- Next: AI art (title screen, icon, rival portraits, staff portraits), APK project (copy car-android), later iOS.

## Ideas for later
- Cloud save (owner said not now)
- Hindi language option
- Studio "More games" screen linking the three games
- Play Store listings for Bank Boss and Resale King
