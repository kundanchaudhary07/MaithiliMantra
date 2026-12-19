# Mithila Mantra | Maithili Panchang 2026–27

A static, browser-native ES-module website. It has no build step, backend, package dependencies, database, or API keys.

## Run locally

Serve this folder over HTTP; browsers do not load JavaScript modules from `file://` URLs.

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> or <http://127.0.0.1:8000/#2027-02-11> for Saraswati Puja. VS Code Live Server also works. The selected language is saved in the browser, and external references require an internet connection.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the site when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The site uses relative asset paths and works at a project-page URL.

## Project files

- `index.html` loads `app.js` as an ES module.
- `app.js` handles the calendar interface, search, date details, and source viewer.
- `data.js` contains fortnight tables: printed page, first ISO date, lunar month, fortnight, sunrise, sunset, and daily rows.
- `indexes.js` contains the printed festival and ceremony indexes and known date differences.
- `festivals.js` contains regional events, alternative spellings, linked sources, cultural notes, and the monthly agenda.
- `words.js` contains interface translations; `gloss.js` maps daily source phrases to English.
- `style.css`, `birds.png`, and `fish.png` provide the presentation and Madhubani artwork.
- The `.txt` files contain font licence notices for the bundled fonts.
- `scans/` contains all 30 pages of the supplied Panchang. The project owner confirms permission to redistribute these scans.

The edition covers 30 July 2026 to 18 July 2027. Month-day keys and featured dates belong to this edition. A later year needs new source data and updated indexes; the calendar does not automatically calculate future muhurats. Only exact source-printed Bhadra transition times are called out as times; they are not auspicious windows. The Panchang lists ceremony dates but does not provide event-specific clock-time windows. Ceremony dates therefore show a notice to verify the local muhurat rather than an unsupported estimate.

This export contains the static website without the ChatGPT hosting sign-in.
