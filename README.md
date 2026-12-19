# F1 Season Predictor

A Monte Carlo simulator for Formula 1 seasons (2022 to 2025). Open `index.html`, pick a season, then simulate the season once or run up to 10,000 simulations to get average championship standings.

## How it works

The 2025 season page ranks drivers by a simple pace score: team base performance minus a driver adjustment, plus random variation. It samples retirements before awarding points. The wet-race flag on that page is descriptive; it does not change pace.

The 2025 page gives Grand Prix points to the first ten finishers and sprint points to the first eight. It does not award a fastest-lap point. The 2022–2024 season scripts include a fastest-lap bonus. Multiple runs report average points for the driver and constructor tables.

## Files

| File | Season |
|---|---|
| `2025.html` / `2025.js` | 2025 grid, with a batch runner for up to 10,000 simulations |
| `2022`-`2024` `.html` / `.js` | earlier seasons |
| `script.js` | React/Recharts version of the 2025 simulator |
| `index.html`, `styles.css` | season picker and styling |

## Provenance

The model was originally written in Python with NumPy. This repository holds a JavaScript port, made so it runs in a browser with no install: open `index.html`.

The 2025 back-test (14 of 24 race winners against a naive baseline of 4 of 24, plus the top 5 in the drivers' championship) was run on the pre-season version of the model. `2025.js` was updated afterwards as the season went on, for example with the Red Bull and Racing Bulls driver swap, so this file does not reproduce the pre-season predictions exactly.

## Check the 2025 scoring

```sh
node --test race-2025.test.cjs
```

These checks use controlled randomness to verify race points, sprint points, retirements and the dry-race flag. They do not measure predictive accuracy.
