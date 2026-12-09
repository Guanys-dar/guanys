# Yuanshen Guan — Academic Website

Bilingual static academic homepage hosted on GitHub Pages at <https://guanys-dar.github.io/guanys/>.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> (English) or <http://localhost:8000/index_zh.html> (Chinese). No build step required.

## Repository Structure

- `index.html` / `index_zh.html` — Bilingual site content, OpenGraph/Twitter metadata, and `JSON-LD` (`Person` + `ScholarlyArticle`) structured data.
- `stylesheet.css` — Responsive design with default **Selected Works (7)** 2-column visual cards and compact **All Papers (18)** directory layout.
- `site.js` — View toggle (`Selected` vs. `All`), multi-token search (`/` shortcut + shareable `?q=...&topic=...` URLs), native figure lightbox, and analytics loader.
- `analytics-config.js` — Single-file config for Visitor Map (MapMyVisitors / ClustrMaps) and traffic analytics (Umami / GoatCounter / GA4).
- `robots.txt` & `sitemap.xml` — Search engine crawl rules and bilingual sitemap with `hreflang` alternates.
- `images/` — Portrait, organization logos, paper thumbnails, and schematic SVGs.

## Enable Visitor Map & Analytics (Standard Practice)

Edit `analytics-config.js` (changes apply automatically to both English and Chinese pages):

1. **Public Visitor Map (Footer)**:
   - Register `https://guanys-dar.github.io/guanys/` at [MapMyVisitors](https://mapmyvisitors.com/) (or [ClustrMaps](https://clustrmaps.com/)).
   - Recommended theme-matched color params for MapMyVisitors:
     `cl=174f46&co=fafbf8&ct=5c6b65&cmo=174f46&cmn=a16a28&w=260&t=tt`
   - Paste the generated `<script src="...">` URL into `mapmyvisitorsSrc` in `analytics-config.js`.
2. **Private Traffic Dashboard (PV/UV, Countries, Referrers, Zero Cookie Banner)**:
   - Create a free site on [Umami Cloud](https://cloud.umami.is/) and paste its `data-website-id` into `umamiWebsiteId` (or use GoatCounter / GA4).
3. **Search Engine Indexing (Google & Bing)**:
   - Add `https://guanys-dar.github.io/guanys/` in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters).
   - Paste the verification `<meta>` tags into `<head>` of `index.html` (and `index_zh.html`), then submit `https://guanys-dar.github.io/guanys/sitemap.xml`.
