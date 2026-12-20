# Gilded Thermal

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/hanhk112023-jpg/gilded-thermal-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/hanhk112023-jpg/gilded-thermal-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

A paper glider flight at dawn — a single-file canvas game with no
dependencies, built for the make.fun best-flight-game bounty
(`best-flight-game-20261220-1200`).

![Gilded Thermal gameplay](screenshots/2-play.jpg)

## How to play

- **Hold** Space, mouse, or touch to climb; **release** to glide down.
  Mouse position also steers gently when you are not holding.
- Thread the **golden rings** to build a combo multiplier (up to ×9).
- Ride the shimmering **thermal columns** for free lift.
- Gather **feathers** for bonus points.
- Dodge **storm clouds** and **headwind birds** — three hits end the flight.
- Wind gusts and rising speed make every minute aloft harder than the last.
- `P` pauses, `M` mutes the wind and chimes, `R` restarts.

Score comes from distance, rings, and feathers; your best flight is kept
in the browser.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or open `game/index.html` directly — everything is inline and offline.

The entry program copies `game/` and `screenshots/` to `/output` and writes
the judge's `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are staged deterministically with `?shot=start|play|end&seed=1`
(see `shots.json`).

## Design notes

- Fixed-step simulation (60 Hz) with air-drag glider physics, banking,
  a ribbon trail, and particle bursts.
- Layered dawn sky: twinkling stars, sun glow, drifting cloud wisps, and
  three parallax mountain ridges.
- Procedural WebAudio: filtered-noise wind that rises with speed, ring
  chimes that climb with the combo, and soft thuds on impact.
- Seeded randomness, so a given `?seed=` always deals the same sky.
- Screen-reader status announcements for rings, gusts, and hull damage.

## License

MIT — see [LICENSE](LICENSE).
