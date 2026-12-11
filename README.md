# HK Next Train

A mobile-first web app showing live MTR train arrival times, built on the
official [data.gov.hk Next Train API](https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data)
(`rt.data.gov.hk/v1/transport/mtr/getSchedule.php`). Pure static files —
no build step, no dependencies — ready to serve from GitHub Pages.

It opens on **Tsing Yi (TSY) on the Airport Express (AEL)**, with the next
trains towards Hong Kong and towards AsiaWorld-Expo side by side. Pick any
other station and the lines serving it become available to switch between.

## Features

- Station-first: pick your station from all 98 stations in a searchable list
  (English name, Chinese name or station code); only the lines serving it are
  offered
- Two-column departure board, one column per direction, each headed by its
  destination; terminal stations show a single column
- All 10 heavy-rail lines and every station code from the official
  [Next Train API data dictionary](https://opendata.mtr.com.hk/doc/Next_Train_DataDictionary_v1.7.pdf)
- English / Traditional Chinese toggle (official MTR names, `lang` passed
  through to the API; auto-detected from your browser language)
- Live destination headings (e.g. *To Hong Kong*); where a direction mixes
  destinations (East Rail) each card names its own, including EAL extras:
  *via Racecourse* and arrival/departure indicators
- Each card leads with the departure time (12-hour clock with AM/PM in English,
  24-hour in Chinese) beside the minutes until it leaves, counted against the
  server clock (handles device clock skew and non-HK timezones), both at a
  matching size on identical cards; the next train in each direction stands out
  and later ones are quieter
- A departing train swipes off the board and the trains behind slide up; newly
  listed trains rise in from the bottom (respects reduced-motion settings)
- Auto-refresh every minute, paused while the tab is hidden; manual refresh button
- Delay and special-service-arrangement banners straight from the API
- Shareable URLs via the hash, e.g. `#TSY/AEL` (station, then line), plus
  localStorage memory of your last view; older `#AEL/TSY/DOWN` links still work
- Installable PWA (manifest + icons), dark/light themes, safe-area aware

## Run locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

A static server is preferred over opening `index.html` directly so the
manifest and hash URLs behave; the API itself is fetched over HTTPS with
`Access-Control-Allow-Origin: *`, so it works from any origin.

## Deploy to GitHub Pages

```sh
git init
git add .
git commit -m "HK Next Train app"
gh repo create hkmtr --public --source=. --push   # or create + push any way you like
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from
a branch → `main` / `/ (root)`**. The site appears at
`https://<user>.github.io/hkmtr/`.

(If you place the files under a subfolder or use Jekyll, keep the included
`.nojekyll` file.)

## Project layout

| File | Purpose |
| --- | --- |
| `index.html` | Page shell |
| `style.css` | Mobile-first dark/light UI |
| `app.js` | Station data, API client, rendering, countdowns |
| `manifest.webmanifest`, `icons/`, `favicon.svg` | PWA assets |
| `tools/make_icons.py` | Regenerates the PNG icons (stdlib only) |

## Data source & disclaimer

Data: MTR Corporation via [data.gov.hk](https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data).
This is an unofficial project with no affiliation to MTR Corporation; times are
estimates and are provided without warranty.
