# Victoria Oyedotun — Portfolio

[![Site checks](https://github.com/VictoriaOyedotun/victoria-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/VictoriaOyedotun/victoria-portfolio/actions/workflows/ci.yml)
[![Live portfolio](https://img.shields.io/badge/Live%20portfolio-2457ff)](https://victoriaoyedotun.github.io/victoria-portfolio/)

A focused portfolio for Victoria Oyedotun, a full-stack software developer who works across interfaces, APIs, data, computer vision, and interactive systems.

## Design goals

- Give recruiters a clear professional introduction within the first viewport
- Show project decisions and outcomes instead of presenting a wall of technologies
- Keep the writing warm, concise, and specific
- Use interaction to support the story without slowing down the page
- Remain accessible and responsive without a framework or runtime dependency

## Structure

```text
index.html
  ├─ introduction and full-stack systems visual
  ├─ selected project case studies
  ├─ experience and core stack
  ├─ about
  └─ contact

assets/css/portfolio.css  → layout, visual system, responsive behaviour
assets/js/portfolio.js    → navigation, scroll reveals, subtle pointer movement
images/                   → project imagery and social preview
contact.html / skills.html → compatibility redirects to page sections
```

## Notable implementation details

- Semantic sections, headings, landmarks, descriptive alternative text, and a skip link
- Responsive navigation with keyboard escape handling
- Reduced-motion support for visitors who prefer less animation
- Lightweight Intersection Observer reveals and pointer-aware card movement
- Open Graph, X card, canonical, sitemap, robots, and structured-person metadata
- Cache-busted stylesheet and script references for GitHub Pages updates

## Run locally

No dependency installation is required.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Checks

```bash
node --check assets/js/portfolio.js
node scripts/check-static-site.mjs
```

The static-site check verifies that local assets referenced by the HTML files exist and prevents outdated Shopify positioning from being reintroduced. GitHub Actions runs both checks on every push and pull request.

## Deployment

GitHub Pages publishes the root of the `main` branch to:

https://victoriaoyedotun.github.io/victoria-portfolio/

## License

The repository retains the original template’s [Creative Commons Attribution 3.0 license](LICENSE.txt). Project screenshots and personal content remain attributable to their respective owners.
