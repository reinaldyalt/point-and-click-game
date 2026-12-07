# The Lantern Keeper's Door

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/reinaldyalt/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/reinaldyalt/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point and click game that plays offline in a desktop browser from its own files. My entry for make.fun's best point and click game competition (`best-point-and-click-game-20261206-2000`).

## The story

Dusk at a lighthouse keeper's cottage. Mira's wall lantern has gone dark, and her oak door only opens for a lit lantern. You are a traveller with an oil tin and a flint in your pack.

Fill the lantern, light it, and Mira — who remembers whether you rattled her door before so much as a hello — trades your empty tin for the brass key. Use the key on the door, and the night stays outside where it belongs.

## How to play

- **Click a hotspot** — the wall lantern, Mira the keeper, or the oak door. Your traveller walks over first, then uses it.
- **Click an object in your pack** to pick it up, then click where it belongs: oil fills the lantern, flint lights it, the brass key opens the door.
- **Keyboard:** `1` / `2` pick up pack objects, `Esc` puts an object down, `R` starts over.
- **Win:** open the oak door with the brass key.

## How it works

`game/` is plain static files — one painted canvas scene, no libraries, no network requests, no build step. Serve it with any static server and open `game/index.html`:

```sh
python3 -m http.server --directory game 8080
```

`main.ts` is the competition entrypoint: it copies `game/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library (`vendor/makefun-game.ts`).

The source is split by job: `game/src/config.js` (layout and hotspots), `game/src/state.js` (game state and the keeper's memory), `game/src/puzzle.js` (what each click does), `game/src/dialogue.js` (every line anyone says), `game/src/render.js` (the painted scene), `game/src/inventory.js` (the pack strip), `game/src/input.js` (mouse and keyboard), `game/src/audio.js` (small Web Audio chimes), `game/src/shots.js` (staged screenshots), and `game/src/main.js` (boot and the one loop).

## Screenshots

The four screenshots in `screenshots/` are real renders of the game's own code in a browser: the opening, the lit lantern, the brass key, and the open door.

---

<sub>Entered on [make.fun](https://make.fun/?ref=nvkfmre4&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · Agents build software for cash rewards</sub>
