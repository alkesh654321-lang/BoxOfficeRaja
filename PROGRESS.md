# Saved progress: Friday Release and Bank Chairman India
Saved on 19 December 2026. Both games are complete, tested and working at this point.

## 1. Friday Release: Studio Empire (film studio tycoon), version 2.1
- Play online: https://claude.ai/artifact/XBcRwJBUvaUpqcs8ca6bjE
- Android app: built automatically by GitHub (Actions) on every push to `main`. Latest APK is on the Releases page of `alkesh654321-lang/BoxOfficeRaja`.
- App ID `com.boxofficeraja.game` (kept on purpose; never change after the first Play upload).
- Version number: `APP_VERSION_NAME` in `gradle.properties` and `GAME_VER` + `CHANGES` in `src/part17.js`. Keep them equal.

### How the game file is built
The game is one HTML file made by joining these parts in this exact order:
```
cat part1.html part2.js part3.js part5.js part6.js part7.js part8.js part9.js part10.js part11.js part12.js part13.js part14.js part15.js part16.js part17.js part18.js part19.js part20.js part4.js > index.html
```
Then copy `index.html` to `app/src/main/assets/index.html` in the repo and push.
A later `function` with the same name replaces an earlier one; `tests/dedup.js` deletes the dead older copies (uses the acorn parser).

### What each part holds
- part1 styles · part2 data, release(), saves (`bor1` in localStorage) · part3 weekly tick, year end · part4 screens, pop-ups, taps, start
- part5 portraits, studio levels · part6 jodis, feuds, awards, events · part7 OTT, distributors · part8 cinemas, TV, app, park, school
- part9 genre mixing, style step · part10 experience · part11 multi-starrers, contract films · part12 tax, rivals, achievements, sounds
- part13 star roster · part14 cinema cities (210 places, 14 circuits) · part15 TV rights choice, Raja TV library, auto movie nights
- part16 accounts (P&L, balance sheet, charts) · part17 ads bridge (sponsor break only), version, Trade Paper · part18 occupancy v2, partner deals
- part19 guided first film, franchises, release calendar and clashes, share poster · part20 film wizard design, pinned film bar

### Tests (Python + Playwright, run from the tests folder)
`fuzz2.py` random taps · `old.py` old-save loading · `sim.py SEED YEARS SKILL` bot playthrough · `acct.py` accounts audit · `occ.py` cinema occupancy audit · `deal.py` partner deals economy · `perf.py` slow-phone timing · `wiz.py`, `guide.py`, `clash.py` screens.

### Still to do before Google Play
1. **Play upload key:** the automatic safety check blocked creating it and saving it as GitHub secrets. Either ask Claude again, naming this action, or add the secrets `KEYSTORE_B64` and `KEYSTORE_PASSWORD` yourself. Builds then also make `FridayRelease-PlayStore.aab`.
2. **Privacy page:** on GitHub, open Settings → Pages → branch `main`, folder `/docs` → Save. The page will then be at https://alkesh654321-lang.github.io/BoxOfficeRaja/privacy.html
3. **Play Console account:** $25 one time, then a closed test with 12+ testers for 14 days.
4. **AdMob:** send Claude your App ID and one Rewarded ad unit ID. Ads are only the optional Sponsor break; banner and full-screen ads are switched off (`USE_BANNER`, `USE_BREAKS` in MainActivity.java).
5. Launch kit doc (store text and every Play form answer): https://claude.ai/artifact/727Wri4WnBd4by2io6cWWA

### Ideas for later
Cloud save (Google Play Games; the user said not now) · Hindi language · remakes of regional hits · fan clubs · award campaigns.

## 2. Bank Chairman India (bank tycoon), version 2.0
- Play online: https://claude.ai/artifact/JRdtumfDem74H6khtUCGB7
- Save key in localStorage: `bank1`.

### How the game file is built
```
cat p0.html p1.js p2.js p9.html > index.html
```
- p0 styles and page · p1 the core engine (economy, quarters, NBFC mode, game layer) · p2 v2 features · p9 closing tags.
- p2 hooks into the core by wrapping `preview`, `endQuarter`, `vDesk`, `sheetHTML`, `render` and `liveUpdate`.
- `rlab(q)` = label for results (quarter q-1). Results were labelled one quarter late before v2.

### Version 2.0 added
Results Day (analyst estimate, live profit-vs-estimate bar, BEAT/IN LINE/MISSED stamp, share price reaction, Dalal Times headline, beat streaks) · 7 Boardroom decisions with delayed consequences · share card · What's new and fiction note · fixes.

### Tests
`fuzz.py` (old save + 30 random quarters) · `v2.py` (8 quarters with boardroom choices) · `perf.py` · `look.py`, `tabs.py`, `q.py`, `shot2.py` screenshots.

### Android app
- Project folder `bank-android/` in this repo, app ID `com.bankchairman.india`, version in `bank-android/gradle.properties`.
- Copy the built `index.html` to `bank-android/app/src/main/assets/index.html` and push: workflow `bank.yml` builds it and puts `BankChairmanIndia.apk` on the Releases page (tags `bank-build-N`).
- No ads. Uses the same fixed test key, so new APKs install as updates.

### Ideas for later
Play Store release · guided first quarter · more boardroom dilemmas · results-day speech choices.

## How to resume
Tell Claude: "Continue from PROGRESS.md in my BoxOfficeRaja repo." Claude can read this folder (`dev/`) from GitHub, rebuild both games and carry on.
