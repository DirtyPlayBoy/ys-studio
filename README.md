# YS! Studio — Landing Page

[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?style=flat-square)](https://dirtyplayboy.github.io/ys-studio/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

Production landing page for **YS! Studio** — a beauty studio in Domodedovo (Moscow region):
nail service, podology, brows, lashes, massage and a training center.

![YS! Studio](assets/images/hero-studio.webp)

## Highlights

- Zero-dependency static site: pure HTML, CSS and JavaScript
- Responsive layout with a single-page anchor navigation
- 3D hero visuals, smooth scroll animations and interactive service cards
- Reviews section driven by Yandex Maps data (`data/reviews-data.js`)
- Optimized WebP images with `<link rel="preload">` for the hero image
- Ready for GitHub Pages or any static hosting

## Project structure

```
index.html        single-page markup
styles.css        all styles (responsive, animations, 3D effects)
script.js         sliders, reviews, 3D effects, forms
assets/images/    studio photos and works (jpg + webp)
data/             reviews data (JSON source and generated JS)
```

## Run locally

No build step required. Use any static server:

```bash
python -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`.

## Reviews data

`data/reviews.json` is the source; `data/reviews-data.js` is generated from it and loaded by the page.
Do not edit the generated file by hand.

## License

[MIT](LICENSE) © 2026 Evgeni Salamakha
