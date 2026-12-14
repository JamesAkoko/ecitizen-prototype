# eCitizen Kenya – Usability Redesign Prototype

A static, dependency-free HTML/CSS/JS prototype that addresses 15 usability problems found in an expert review of the eCitizen home page (mobile view). It keeps the original section order, logos, photograph and colour palette.

> **Disclaimer:** This is an independent design exercise, not an official Government of Kenya product. Logos, emblems and the photograph were cropped from screenshots of the live site and belong to their respective owners. Agency descriptions are placeholders to be confirmed by the agencies. Swahili text is illustrative. Sign in, Register and service links are demo-only.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy with GitHub Pages
1. Push to GitHub (see below).
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. Your site appears at `https://<username>.github.io/<repo>/`.

## Structure
```
index.html        page markup
css/styles.css    design tokens, layout, dark mode, high-contrast
js/app.js         data (agencies, counties), search, filters, a11y controls, SW/EN toggle
assets/           logos, county emblems, hero image (cropped from the original site)
```

## Key improvements
- Sign in / Register in a sticky header and directly under the hero
- Single search with live suggestions; visible shortcut grid (no carousel)
- Agency filter + topic chips; six shown first, "Show all" on demand; full descriptions
- Clearer agency names, AA text contrast, explicit "Open service" links
- Text size, high contrast, dark mode, skip link, 44 px targets, Kiswahili toggle

## Customising
- Edit agencies in `js/app.js` (array `A`: name, description, logo key, topic, search keywords, featured flag, optional tag).
- Edit counties in array `C`; colours are CSS variables at the top of `css/styles.css`.
