# Onda Seaside Kitchen

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock seaside restaurant site with a tabbed menu, live table reservation planner, kitchen story, and journal notes.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Sun-bleached Mediterranean poster with cream paper, sea blue, tomato ink, lemon yellow, checker strips, and Bricolage Grotesque display type. A bright, playful seaside poster: chunky Bricolage headlines, checker-tape borders, tilted sticker cards with offset shadows, tabbed menu sheets, and generous cream space against sea-blue and lemon bands. All visual styling lives in a single bespoke `src/styles/site.css`.

## Features

- Five-tab menu sheet (Antipasti, Pasta, Grill, Dolci, Drinks) with dish panels and live status.
- Reservation planner with date, time slot, party stepper, seating area, occasion, live summary, validation, and localStorage persistence.
- Dietary tag key and kitchen notes on the menu page.
- Story page with chef, sourcing principles, suppliers, and room notes.
- Three journal notes with pull quotes and related menu or booking links.
- Six Three.js seaside still-life renders used across hero, menu, story, and journal.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with ribbon, poster hero, today strip, signature dishes, story band, aperitivo band, journal teaser, and CTA |
| `pages/menu.html` | Tabbed menu with five categories and dietary key |
| `pages/reservations.html` | Table reservation planner with live summary and saved confirmation |
| `pages/story.html` | Kitchen story, chef, suppliers, and room notes |
| `pages/journal.html` | Journal index with three notes |
| `pages/journal/<slug>.html` | Three journal articles with related links |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4345 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4345` by default. Override with `HOST_PORT=4445 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0036-onda-seaside-kitchen/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
