# Prince Project Universe

One front door to eleven finished repositories and 27 live demos by Prince.

Live site: https://princeshahgithub.github.io/Prince-Project-Universe/

## Repositories

- C-Projects: ten C projects with live browser demos.
- JAVA-Projects: twelve Java projects with live browser demos, including enhanced Tic-Tac-Toe with Vs AI and Two Players.
- Cpp-Projects: ten C++ projects with live browser demos.
- HTML-CSS-Basic-Codes: 100 polished HTML-CSS codes, private, no public showcase.
- RSI-INDICATOR: RSI strategy with historical replay demo.
- Ansi-C: 100 polished Ansi-C programs, no public showcase.
- OBLIVIONX-AI: anomalous-login detection on synthetic data with dynamic map, graphs, and CSV upload demo.
- Expense-Tracker-: EXPENSO expense tracker with video-matched static demo.
- TypeLite: typing test with WPM, accuracy, leaderboard, results, and premium demo only.
- Apex-Gym: gym shop, class booking, cart, checkout, reviews, and sample Admin demo.
- BrewAndBean: cafe online ordering, table reservations, cart, checkout, reviews, and sample Admin demo.

## Features

- Three.js pillar scene for the C, Java, and C++ collections.
- Search across 40 explorer entries.
- Filters for every collection plus a Flagships filter with 10 entries.
- Direct links to each repository and live demo where one exists.
- Static site only. It links to demos and repositories; it does not run their servers, databases, payments, or accounts.

## Run locally

Open `docs/index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000/

## Verify

```sh
node tools/validate.mjs
```

## Publishing

GitHub Pages serves this site from the `main` branch, `docs` folder.

Three.js is bundled locally in `docs/three.bundle.js`; its license notice is in `docs/THREE-LICENSE.txt`.
