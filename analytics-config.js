/**
 * Analytics & Visitor Map Configuration (shared by index.html and index_zh.html)
 *
 * Fill in any service you want to enable; leave empty ('') to keep it disabled
 * with zero third-party network requests or broken placeholders.
 *
 * Recommended standard academic setup:
 *   1. Visitor Map (visible in footer): register https://guanys-dar.github.io/guanys/
 *      at https://mapmyvisitors.com/ (use color params matching this site:
 *      cl=174f46&co=fafbf8&ct=5c6b65&cmo=174f46&cmn=a16a28&w=260&t=tt)
 *      and paste the generated <script src="..."> URL into mapmyvisitorsSrc below.
 *   2. Private Dashboard (PV/UV, countries, referrers, no cookie banner):
 *      - Umami Cloud (free): https://cloud.umami.is/ -> set umamiWebsiteId
 *      - or GoatCounter (free): https://www.goatcounter.com/ -> set goatcounterEndpoint
 *      - or Google Analytics 4: set gaMeasurementId ('G-XXXXXXXXXX')
 */
window.SITE_ANALYTICS = {
  // Public visitor map rendered neatly in the footer (choose MapMyVisitors or ClustrMaps)
  mapmyvisitorsSrc: '',
  clustrmapsSrc: '',

  // Privacy-friendly traffic dashboard (recommended: Umami or GoatCounter)
  umamiWebsiteId: '',
  umamiScriptSrc: 'https://cloud.umami.is/script.js',
  goatcounterEndpoint: '', // e.g. 'https://guanys.goatcounter.com/count'

  // Optional Google Analytics 4 Measurement ID (e.g. 'G-XXXXXXXXXX')
  gaMeasurementId: ''
};
