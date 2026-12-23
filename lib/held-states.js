// States whose pages are held out of search: the state hub (app/[slug]/page.js), its
// condition pages (app/[slug]/[conditionSlug]/page.js) and its UTI FAQ page
// (app/faq/deep-dive/[slug]/page.js) render "noindex, follow", and app/sitemap.js skips
// all three. The pages stay up for patients and direct links.
//
// Missouri: held since 2026-12-16 (condition pages, PR 359) and 2026-12-22 (hub) until the
// Missouri template clears the open RSMo 334.108.3 counsel question. The Dec 8 duplicate
// check also measured DC/MI/MO condition pages at 0.81 mean similarity, the highest on the
// site. When counsel clears it, remove 'mo' here and restore its line in public/llms.txt.
export const NOINDEX_HELD_STATES = new Set(['mo']);
