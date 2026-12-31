# SelbyAI

Static landing page for **SelbyAI**, an AI integration and business automation consultancy for small businesses.

The site is a single `index.html` plus assets. There is no build step, custom backend, payment flow, or tracker. The contact form posts to FormSubmit, which emails `astartesprime.llc@gmail.com`. The first FormSubmit submission sends a one-time activation email to that inbox; it must be confirmed before later messages are delivered.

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
- `assets/js/main.js` — hero canvas, scroll reveal, card tilt, mobile nav, contact form
- `assets/img/favicon.svg` — favicon and brand mark
- `assets/img/og-image.png` — Open Graph / social preview image
