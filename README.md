# twin-atlas

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Muelsyse-0721/twin-atlas/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Muelsyse-0721/twin-atlas/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twin Atlas is a spot-the-difference game about a cartographer who painted
every place twice — and lied seven times in the twin. Six hand-coded canvas
paintings (a harbour at dawn, an alpine village, a night market, a
greenhouse, a desert observatory and a coral cove) sit side by side with
their twins; click either picture where they disagree and a gold ring marks
the lie on both. A remaining counter, timer, streak scoring, three breathing
hints, a Sharp mode where misses cost time, star ratings and per-place best
times keep the hunt honest. Some places hide more than seven candidate lies
and rotate which seven are live each round, so replays are never quite the
same painting.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game itself is plain static files under `game/` — any static server
works, and it makes no network requests. `main.ts` is the make.fun
entrypoint: it copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored library in `vendor/`.

## How it plays

- **Click** either painting where the two disagree; found lies ring in gold
  on both sides and the counter of remaining lies ticks down.
- **Keyboard**: arrows move a reticle, `Tab` switches picture, `Enter`
  marks, `H` spends a hint, `1–6` jumps between places, `R` restarts.
- **Hints** (3 per place) breathe a gold ring around one hiding place for
  50 points; **Sharp mode** makes every miss cost five seconds instead.
- Finish a place for a star rating and a time bonus; best times and
  completed places are kept in `localStorage`. Sound is synthesized with
  WebAudio — there are no audio or image assets at all, every scene is
  drawn by code.

## Source layout

- `game/js/scenes.js` — the six paintings and their candidate differences
- `game/js/game.js` — hunt state, scoring, hints, keyboard, overlays
- `game/js/audio.js` — synthesized WebAudio cues

---

<sub>Entered on [make.fun](https://make.fun/?ref=dn46qn0d&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
