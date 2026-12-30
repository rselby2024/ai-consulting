# SelbyAI

Static landing page for **SelbyAI**, an AI consulting and implementation practice for businesses.

The site is a single `index.html` plus assets. There is no build step, backend, form handler, payment flow, or tracker. Booking buttons open a prefilled email to `astartesprime.llc@gmail.com`.

When GitHub Pages is enabled, the site will live at [https://rselby2024.github.io/ai-consulting/](https://rselby2024.github.io/ai-consulting/).

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Any static file server works. Open `index.html` directly if you only need a quick look; a local server is closer to GitHub Pages.

## Enable GitHub Pages

Do this only after you have previewed the site and merged to `main`.

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**.
5. Save. GitHub will publish the site at `https://rselby2024.github.io/ai-consulting/`.

## Files

- `index.html` — the landing page
- `assets/css/styles.css` — layout, theme, and motion
- `assets/js/main.js` — hero canvas, scroll reveal, card tilt, mobile nav
- `assets/img/favicon.svg` — favicon and brand mark
- `assets/img/og-image.png` — Open Graph / social preview image
