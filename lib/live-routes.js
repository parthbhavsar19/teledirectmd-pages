// Which state × condition pages exist, and which URLs vercel.json retires.
//
// Server-side only (it imports vercel.json). Used by the route gate
// (generateStaticParams), the sitemap and the "other states" link modules, so
// all three agree. Before this existed, the pilot map was copied into three
// files and the link modules linked every state to every condition, which
// produced thousands of links to pages that were never built.

import vercelConfig from '../vercel.json';
import { getInsurerStateSlugs } from '../data/insurance/insuranceConfig';
import insurerStatePages from '../data/insurance/insurer-state-pages.json';

// VT pilot cohort (2026-06-04): restrict /vt/ static generation to the 10 hand-crafted
// condition pages — the other ~50 slugs are not staged and must NOT fall through to the
// generic template (would emit scaled templated content, the April 2026 deindex trap).
// Vermont, Virginia, and Alaska share the same demand-gated pilot cohort. Only these
// condition slugs generate and enter the sitemap; every other state-condition route stays
// unpublished. Alaska is cash-pay only and receives state-specific compliance content from
// data/state-templates/ak.json.
// Alaska diverges from VT/VA. The AK cohort was originally copied verbatim from
// Vermont's slug list for consistency, not chosen from Alaska demand. Google Ads
// volume for Alaska (geo 21132) showed the mismatch: the five conditions removed
// below draw 10-30 searches/mo in-state, while eczema (390/mo), hair loss
// (590/mo, $15.64 CPC), psoriasis (260/mo, $21.19 CPC) and gout (170/mo) had no
// page at all. Uncovered measurable demand (3,070/mo) exceeded covered (1,730/mo).
//
// VT and VA keep the original set — their pages are indexed and must not change.
//
// NOT included: strep throat, which is the largest single term in Alaska at
// 1,000/mo. There is no strep condition in data/conditions/; it is folded into
// sore-throat-treatment-online, which itself draws only 30/mo. That naming
// mismatch is national, not Alaskan, and needs its own decision.
export const VT_VA_PILOT_CONDITIONS = new Set([
  'uti-treatment-online', 'yeast-infection-treatment-online', 'bv-treatment-online',
  'cold-sore-treatment-online', 'seasonal-allergies-treatment-online', 'hypertension-refills-online',
  'pink-eye-treatment-online', 'shingles-treatment-online', 'sinus-infection-treatment-online',
  'sore-throat-treatment-online', 'tick-bite-treatment-online', 'influenza-treatment-online',
  'common-cold-treatment-online', 'ear-pain-treatment-online', 'hyperlipidemia-refills-online',
  'hypothyroidism-refills-online', 'chlamydia-treatment-online', 'doxypep-sti-prevention-online',
  'acne-treatment-online', 'cellulitis-treatment-online',
]);

// Removed vs VT/VA: common-cold (10/mo), seasonal-allergies (20/mo),
// doxypep (30/mo), hyperlipidemia (30/mo, and 0 clicks in 90d across all 40
// states that publish it), influenza (50/mo, 2 clicks nationally).
// Added: eczema, hair-loss, psoriasis, gout.
export const AK_PILOT_CONDITIONS = new Set([
  'uti-treatment-online', 'yeast-infection-treatment-online', 'bv-treatment-online',
  'cold-sore-treatment-online', 'hypertension-refills-online',
  'pink-eye-treatment-online', 'shingles-treatment-online', 'sinus-infection-treatment-online',
  'sore-throat-treatment-online', 'tick-bite-treatment-online',
  'ear-pain-treatment-online',
  'hypothyroidism-refills-online', 'chlamydia-treatment-online',
  'acne-treatment-online', 'cellulitis-treatment-online',
  'eczema-treatment-online', 'hair-loss-treatment-online',
  'psoriasis-refills-online', 'gout-treatment-online',
]);

// New York (2026-10-26). Chosen from New York demand, not copied from another
// state. Google Ads volume for New York State (geo 21167, pulled 2026-10-26 via
// DataForSEO) ranked the catalogue; the top of the list by monthly NY volume was
// yeast infection (44,400 across its terms), strep/sore throat (38,000), scabies
// (33,110), sinus infection (30,100), hair loss (27,220), flu (26,160), acid reflux
// (24,840), pink eye (22,420), tick bite (19,840) and BV (19,820).
//
// Google Ads reports 0 for UTI, chlamydia, genital herpes and cold sore terms in
// New York. That is Google's health-ads policy suppression, not absent demand:
// DataForSEO clickstream for the same terms nationally is 7,290/mo (uti treatment),
// 6,686 (chlamydia treatment), 1,156 (herpes treatment) and 5,530 (cold sore
// treatment). They stay in. DoxyPEP is in because New York City and New York State
// publish their own doxy-PEP guidance, which gives the page real state content.
//
// Left out despite volume: head lice ("lice treatment" 8,100/mo is parents
// searching for children; adults only) and common cold (low intent). Cat bite is in
// for the national cat-bite guide's audience and because it is the site's top page.
export const NY_PILOT_CONDITIONS = new Set([
  'uti-treatment-online', 'yeast-infection-treatment-online', 'bv-treatment-online',
  'sore-throat-treatment-online', 'sinus-infection-treatment-online', 'influenza-treatment-online',
  'covid-19-treatment-online', 'pink-eye-treatment-online', 'ear-pain-treatment-online',
  'tick-bite-treatment-online', 'scabies-treatment-online', 'chlamydia-treatment-online',
  'trichomoniasis-treatment-online', 'genital-herpes-treatment-online', 'cold-sore-treatment-online',
  'doxypep-sti-prevention-online', 'erectile-dysfunction-treatment-online', 'hair-loss-treatment-online',
  'eczema-treatment-online', 'psoriasis-refills-online', 'tinea-treatment-online',
  'dandruff-treatment-online', 'acid-reflux-refills-online', 'hypertension-refills-online',
  'cat-bite-treatment-online',
]);

// Arkansas (2026-12-11). Chosen from Arkansas demand, not copied from another
// state. Google Ads volume for Arkansas (DataForSEO location 21135, 12-month
// average Dec 2025 to Nov 2026, pulled 2026-12-11) ranked the catalogue. Top of the
// list: hemorrhoids (8,100/mo), poison ivy (6,600), ringworm (6,600), impetigo
// (6,600), UTI (uti antibiotics 5,400), flu (5,400), shingles (5,400), strep throat
// (4,400), eczema, psoriasis, scabies and cellulitis (4,400 each).
//
// Unlike New York, sexual-health terms were not policy-suppressed in Arkansas
// (UTI, chlamydia, herpes, trichomoniasis and BV returned real volumes). Acne-intent
// terms were suppressed, and acne sits at roughly 600-800/mo by US-ratio estimate, so
// it is out. Tick bite is in for lyme (2,900), tick bite (1,900), Rocky Mountain
// spotted fever (1,000) and alpha-gal (3,600): Arkansas is one of five states that
// together reported 63% of U.S. spotted fever rickettsiosis cases (CDC MMWR 2016).
//
// Left out despite volume: impetigo (mostly children; adults only), norovirus
// (self-limited, news-driven), metformin (mostly informational, refills need labs),
// contact dermatitis (overlaps poison ivy). First alternates: acid reflux, COVID-19,
// dandruff.
export const AR_PILOT_CONDITIONS = new Set([
  'uti-treatment-online', 'yeast-infection-treatment-online', 'bv-treatment-online',
  'sore-throat-treatment-online', 'influenza-treatment-online', 'shingles-treatment-online',
  'cellulitis-treatment-online', 'tinea-treatment-online', 'poison-ivy-oak-treatment-online',
  'tick-bite-treatment-online', 'scabies-treatment-online', 'eczema-treatment-online',
  'psoriasis-refills-online', 'hemorrhoid-treatment-online', 'pink-eye-treatment-online',
  'sinus-infection-treatment-online', 'chlamydia-treatment-online', 'trichomoniasis-treatment-online',
  'genital-herpes-treatment-online', 'cold-sore-treatment-online', 'erectile-dysfunction-treatment-online',
  'hair-loss-treatment-online', 'gout-treatment-online', 'hypothyroidism-refills-online',
  'hypertension-refills-online',
]);

export const PILOT_COHORT_BY_STATE = {
  vt: VT_VA_PILOT_CONDITIONS,
  va: VT_VA_PILOT_CONDITIONS,
  ak: AK_PILOT_CONDITIONS,
  ny: NY_PILOT_CONDITIONS,
  ar: AR_PILOT_CONDITIONS,
};

// Does the route gate build /{stateSlug}/{conditionSlug}/ ?
export function stateHasCondition(stateSlug, conditionSlug) {
  const cohort = PILOT_COHORT_BY_STATE[stateSlug];
  return !cohort || cohort.has(conditionSlug);
}

// Routes ahead of `handle: filesystem` win over built pages. A 410 or a
// redirect there means a built page at that path is never served.
const RETIRING_ROUTES = (() => {
  const out = [];
  for (const r of vercelConfig.routes || []) {
    if (r.handle === 'filesystem') break;
    if (!r.src || r.continue) continue;
    const status = Number(r.status || 0);
    if (status === 410 || (status >= 300 && status < 400)) {
      out.push(new RegExp(`^${r.src.replace(/^\^/, '').replace(/\$$/, '')}$`));
    }
  }
  return out;
})();

// True when vercel.json retires or redirects this path before the build output.
export function isRetiredPath(path) {
  const p = path.endsWith('/') ? path : `${path}/`;
  const bare = p.slice(0, -1);
  return RETIRING_ROUTES.some((re) => re.test(p) || re.test(bare));
}

// The live URL for a state × condition page, or null if it is not served.
export function stateConditionHref(stateSlug, conditionSlug) {
  if (!stateHasCondition(stateSlug, conditionSlug)) return null;
  const href = `/${stateSlug}/${conditionSlug}/`;
  return isRetiredPath(href) ? null : href;
}

// Insurer x state pages that are built and listed in the sitemap (full state
// names, as the hub routes use). Internal links to /insurance/{insurer}/{state}/
// only point at these, so links and sitemap cannot disagree.
export const INSURER_STATES = {
  ...Object.fromEntries(
    Object.entries(insurerStatePages).filter(([k]) => !k.startsWith('_'))
  ),
  // Curative state pages are config-driven: enabling a state in CURATIVE_STATES
  // adds it here, to the route's generateStaticParams, and to the sitemap at once.
  curative: getInsurerStateSlugs('curative'),
};

