# Curb Appeal — handover note (saved 24 Dec 2026)

Read this first when resuming. Everything needed is in this repo.

## Where things are
| What | Where |
|---|---|
| Latest game (v4.0) | `dev/flip-tycoon/CurbAppeal-v4.0.html` (every older version beside it) |
| Source code | `dev/flip-tycoon/src/` (load order in `build.sh`), guide in `ARCHITECTURE.md` |
| 3D art + engine | `dev/flip-tycoon/assets/` (Kenney CC0 models, three.js r188 MIT) |
| Tests | `dev/flip-tycoon/tests/` (`run_all.sh` = full suite, 28 tests) |
| Tools | `dev/flip-tycoon/tools/` (audit, AI stats, asset packing) |
| Android app | `curb-android/` + `.github/workflows/curb.yml` (push → GitHub builds `CurbAppeal.apk` as release `curb-build-N`) |
| Version history | `PROGRESS.md` (one line per release, newest near the "7 ranks" line) |
| Online game | claude.ai artifact slug `f97b14ee-7c9a-441b-9cbc-050407ef6db3` (latest version id `1798077156-9ad3` = v4.0) |

## Restoring the workspace in a new chat
```
git clone https://github.com/alkesh654321-lang/BoxOfficeRaja /home/claude/boxofficeraja
mkdir -p /home/claude/flip && cp -r /home/claude/boxofficeraja/dev/flip-tycoon/{src,assets,tools,build.sh,ARCHITECTURE.md} /home/claude/flip/
cp -r /home/claude/boxofficeraja/dev/flip-tycoon/tests /home/claude/flip/test
cd /home/claude/flip && sh build.sh            # makes index.html (needs studio/splash-template.html from the repo)
sh test/run_all.sh                              # all PASS (a Google-font network warning is normal)
```
Tests open `/home/claude/flip/index.html`. Playwright is preinstalled; no installs needed.

## Release routine (the user expects this every time)
1. Back up: copy `index.html` to `backups/vOLD.html` and `src/` to `backups/vOLDsrc/`.
2. Change code, bump `GAME_VER` in `src/engine.js`, add a "What's new" card in `shNews` (`src/ui.js`).
3. `sh build.sh`, run tests, look at screenshots.
4. Update the online game (`publish_files`, base_version = current live version; say "updated", never "published").
5. Copy src/tests/html to `dev/flip-tycoon/`, add a PROGRESS.md line, commit with `[skip ci]`, push.
6. For an APK: copy `index.html` to `curb-android/app/src/main/assets/index.html`, bump `APP_VERSION_NAME` in `curb-android/gradle.properties`, push (no `[skip ci]`), wait for the run, download `CurbAppeal.apk` from the release.

## About the user
- Indian, non-coder, uses a phone. Studio name **Saffron Studio**. Wants simple English.
- Always: backup before changes, a version number and What's new note, premium quality for US/EU/AU players, no cheap ads, twisted brand names.
- Gives full creative freedom ("it's your game"); often pastes outside reviews and asks for an opinion.
- Their own game save is in the browser artifact; the APK has a separate save (move it with a backup code).

## State at v4.0 (what exists)
Flipping, renovation with design styles, buyers with personalities, rivals running real businesses with memory, grudges, joint ventures, Rich List reactions, duels, story arcs as phone chats, landmarks, signature properties (Golden Deeds), leagues City→World, real-time clock (1 week = 20 s), away progress, takeovers, city price ladder with moving money between cities, 3D city (Kenney art), neighbourhood stages with protest choices, economic cycles with warnings, headquarters tiers and business specialties, evergreen & brass look.

## Ideas offered but not built yet
- Rare live auctions for luxury properties only.
- Themed property collections (Victorian, beachfront…).
- Phone-call offers: investor wants to buy your rental portfolio, celebrity renovation job.
- Redraw house art in the evergreen & brass style.
- New cities beyond the current six areas.
