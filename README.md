# Yuanshen Guan — academic website

Bilingual static academic portfolio, published with GitHub Pages at https://guanys-dar.github.io/guanys/.

## Preview locally

Run `python3 -m http.server 8000` from this folder, then open http://localhost:8000.
There are no packages to install and no build step.

## Maintain the site

- `index.html` and `index_zh.html`: English and Chinese content. Keep both versions in sync.
- `stylesheet.css`: shared responsive layout and print styles.
- `site.js`: optional publication search and topic filters. All publications remain available without JavaScript.
- `images/`: existing portrait, organization logos, and publication assets.
- `favicon.svg`: site icon.

Publication cards carry a `data-category` attribute (`preference`, `reasoning`, `physic`, or `optical`). Group headings use the same attribute. Add papers as `.pub-card` elements, with an abstract in a native `details` element. Search includes titles, venues, authors, and abstracts.

## Publish

Review the changes before pushing to the branch configured for GitHub Pages. No custom domain is configured; the template's inherited `jonbarron.info` CNAME has been removed.

Originally based on Jon Barron's academic website template.
