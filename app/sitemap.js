import { stateConditionHref, INSURER_STATES } from '../lib/live-routes';
import { contentDate } from '../lib/content-dates';
import { stateLandingDate, conditionPageDate, loadStateTemplate } from '../lib/state-template';
import fs from 'fs';
import path from 'path';
import { getFluHubSitemapEntries } from '../lib/flu-hub-sitemap.mjs';
import { getStates, getPausedNoticeStates, getConditionSlugs } from '../lib/get-data';
import { NOINDEX_HELD_STATES } from '../lib/held-states';
import { INSURERS, INSURANCE_CONDITIONS, getInsurerStateSlugs } from '../data/insurance/insuranceConfig';
import { AETNA_CA_CONDITION_DETAILS } from '../data/insurance/aetna-ca-conditions';
import { isRetiredInsuranceUrl } from '../data/insurance/retired-urls';
import { COST_PAGE_SLUGS } from '../lib/cost-pages-config';
import { COMPARE_PAGE_SLUGS } from '../lib/compare-pages-config';
// SYMPTOM_PAGE_SLUGS import removed 2026-07-18 — standalone /symptoms/* URLs retired.
import { USE_CASE_PAGE_SLUGS } from '../lib/use-case-pages-config';
import { FAQ_PAGES } from '../lib/faq-deep-dive-pages';

const SITE = 'https://teledirectmd.com';

// Static top-level routes
const STATIC_ROUTES = [
  { path: '', priority: 1.0, changefreq: 'weekly' },
  { path: '/what-we-treat', priority: 0.9, changefreq: 'weekly' },
  { path: '/who-we-serve', priority: 0.8, changefreq: 'monthly' },
  { path: '/states-we-serve', priority: 0.9, changefreq: 'weekly' },
  { path: '/insurance', priority: 0.95, changefreq: 'weekly' },
  { path: '/faq', priority: 0.7, changefreq: 'monthly' },
  { path: '/media-mentions', priority: 0.6, changefreq: 'monthly' },
  { path: '/about/', priority: 0.6, changefreq: 'monthly' },
  { path: '/careers/', priority: 0.5, changefreq: 'monthly' },
  { path: '/reviews', priority: 0.7, changefreq: 'weekly' },
  // 2026-05-23: Employer + Broker pages
  { path: '/employers', priority: 0.9, changefreq: 'weekly' },
  { path: '/employers/brokers', priority: 0.8, changefreq: 'weekly' },
  { path: '/partners', priority: 0.8, changefreq: 'monthly' },
  // 2026-05-23: Industry-specific employer pages
  { path: '/employers/trucking/', priority: 0.85, changefreq: 'monthly' },
  { path: '/employers/restaurants/', priority: 0.85, changefreq: 'monthly' },
  { path: '/employers/home-care/', priority: 0.85, changefreq: 'monthly' },
  { path: '/employers/construction/', priority: 0.85, changefreq: 'monthly' },
  { path: '/employers/cleaning/', priority: 0.85, changefreq: 'monthly' },
  // 2026-05-23: 5 hub pages added to repair orphan-parent breadcrumb violations
  // (each was previously HTTP 404 while child pages declared them as parents
  // in BreadcrumbList JSON-LD). See /home/user/workspace/insurance_cleanup for
  // related Q1 2026 deindex audit context.
  // 2026-07-18: /symptoms hub removed — entire cluster retired, 301s in vercel.json
  { path: '/compare', priority: 0.85, changefreq: 'weekly' },
  { path: '/cost', priority: 0.85, changefreq: 'weekly' },
  { path: '/faq/deep-dive', priority: 0.75, changefreq: 'monthly' },
  { path: '/news', priority: 0.7, changefreq: 'weekly' },
  // Aetna California rollout — May 2026
  { path: '/california-aetna', priority: 0.9, changefreq: 'weekly' },
  { path: '/california/telehealth-urgent-care-aetna', priority: 0.85, changefreq: 'weekly' },
  { path: '/news/aetna-california-may-2026', priority: 0.7, changefreq: 'monthly' },
  { path: '/news/anthem-blue-cross-california-september-2026', priority: 0.7, changefreq: 'monthly' },
  // Anthem Blue Cross CA: single state page, no condition fan-out, so it is
  // listed here instead of INSURER_STATES (which would emit fan-out URLs).
  { path: '/insurance/blue-cross-blue-shield/california/', priority: 0.9, changefreq: 'weekly' },
  // Alaska rural telemedicine package — August 2026
  // (Alaska wildfire health guide auto-enumerated from public/health-guides/)
  { path: '/partners/tribal-health-alaska', priority: 0.7, changefreq: 'monthly' },
  // Health guide library index (the guides themselves are enumerated in section 13).
  { path: '/health-guides', priority: 0.85, changefreq: 'weekly' },
  { path: '/clinical-evidence/rural-telemedicine-alaska', priority: 0.8, changefreq: 'monthly' },
];

// Who We Serve segments (12 pages)
const WWS_SEGMENTS = [
  'uninsured-affordable-care', 'truck-drivers', 'travel-nurses', 'small-business-owners',
  'remote-workers', 'military-families', 'international-visitors', 'early-retirees',
  'college-students', 'hdhp-hsa-holders', 'gig-workers', 'flight-attendants',
];


// lastmod must be a real content date. Stamping every URL with the build time
// (as this did before) makes search engines ignore lastmod entirely.
const LASTMOD_BY_PREFIX = [
  ['/who-we-serve/uninsured-affordable-care', 'uninsuredCare'],
  ['/who-we-serve/truck-drivers', 'truckDrivers'],
  ['/who-we-serve/gig-workers', 'gigWorkers'],
  ['/who-we-serve', 'whoWeServe'],
  ['/use-case/', 'useCasePages'],
  ['/compare/teledirectmd-vs-mdlive', 'compareMdlive'],
  ['/compare/teledirectmd-vs-amwell', 'compareAmwell'],
  ['/compare/teledirectmd-vs-doctor-on-demand', 'compareDoctorOnDemand'],
  ['/compare/teledirectmd-vs-sesame', 'compareSesame'],
  ['/compare/teledirectmd-vs-walgreens-virtual', 'compareWalgreens'],
  ['/compare/teledirectmd-vs-', 'comparePages'],
  ['/compare', 'compareHub'],
  ['/cost/urgent-care-cost-without-insurance', 'urgentCareCost'],
  ['/cost/uti-treatment-cost', 'conditionCostPages'],
  ['/cost/sinus-infection-treatment-cost', 'conditionCostPages'],
  ['/cost/sore-throat-treatment-cost', 'conditionCostPages'],
  ['/cost/flu-treatment-cost', 'conditionCostPages'],
  ['/cost/online-doctor-visit-cost', 'doctorVisitCost'],
  ['/cost/er-visit-cost-without-insurance', 'erVisitCost'],
  ['/cost', 'costPages'],
  ['/faq/deep-dive', 'faqDeepDive'],
  ['/faq', 'faq'],
  ['/about/', 'about'],
  ['/states-we-serve', 'statesWeServe'],
  ['/insurance', 'insurance'],
  ['/reviews', 'reviews'],
];

function lastmodFor(path) {
  for (const [prefix, key] of LASTMOD_BY_PREFIX) {
    if (path.startsWith(prefix)) return contentDate(key);
  }
  const segs = path.split('/').filter(Boolean);
  if (segs.length === 2 && STATE_SLUG_SET.has(segs[0])) return conditionPageDate(loadStateTemplate(segs[0]), segs[1]);
  if (segs.length === 1 && STATE_SLUG_SET.has(segs[0])) return stateLandingDate(segs[0]);
  if (segs.length === 1 && CONDITION_SLUG_SET.has(segs[0])) return contentDate('nationalConditionPages');
  return undefined; // unknown: omit rather than invent a date
}

// Health guides carry their own dateModified / lastReviewed in JSON-LD.
function guideLastmod(indexPath) {
  try {
    const html = fs.readFileSync(indexPath, 'utf8');
    const m = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/)
      || html.match(/"lastReviewed"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : undefined;
  } catch {
    return undefined;
  }
}

function url(path, priority = 0.7, changefreq = 'monthly', lastmod) {
  // Every page is served with a trailing slash; a bare path costs a redirect.
  const p = path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
  const entry = {
    url: `${SITE}${p}`,
    changeFrequency: changefreq,
    priority,
  };
  const lm = lastmod || lastmodFor(p);
  if (lm) entry.lastModified = lm;
  return entry;
}

const STATE_SLUG_SET = new Set(getStates().map((st) => st.slug));
const CONDITION_SLUG_SET = new Set(getConditionSlugs());

export default function sitemap() {
  const urls = [];

  // 1) Static top-level pages
  for (const r of STATIC_ROUTES) urls.push(url(r.path, r.priority, r.changefreq));

  // 2) Who We Serve segments
  for (const seg of WWS_SEGMENTS) urls.push(url(`/who-we-serve/${seg}`, 0.7, 'monthly'));

  // 3) State landing pages + condition×state pages (/{state}/, /{state}/{condition}/)
  // VT pilot cohort (2026-06-04): Vermont is a new-state launch limited to 10 hand-crafted
  // condition pages. Do NOT emit /vt/<every-condition>/ — only the 10 pilot URLs are surgical-
  // routed; the rest would fall through to the generic template and trigger Google's
  // scaled-content classifier (the April 2026 deindex pattern).
// NATIONAL-ONLY conditions (2026-06-14): travel-medicine and altitude-sickness are
  // single, unique national pages. Do NOT emit /{state}/<these>/ — they have no per-state
  // clinical differentiation, so 42 templated state variants each would re-create the exact
  // near-duplicate cluster that drove the May 2026 deindex. Only the national /{cond}/ URLs
  // are submitted; the state-prefixed variants still render (routing) but are kept out of the
  // sitemap. The original plan was to hold them until the Delaware-canary recovery validated
  // the deep-content state template. That gate was set aside at the owner's direction (PR #41,
  // 2026-06-14) and then removed at the owner's request (PR #78, 2026-08-12); no formal canary
  // pass was recorded. These conditions stay national-only by choice, not pending a check.
  // The one exception is the hand-built Colorado altitude page below (PR #185, 2026-11-03).
  const NATIONAL_ONLY_CONDITIONS = new Set([
    'travel-medicine-treatment-online',
    'altitude-sickness-treatment-online',
    'malaria-prophylaxis-treatment-online',
    'travelers-diarrhea-treatment-online',
    'oral-typhoid-vaccine-online',
  ]);
  // Vermont, Virginia, and Alaska share the same demand-gated pilot cohort. Only these
  // condition slugs generate and enter the sitemap; every other state-condition route stays
  // unpublished. Alaska is cash-pay only and receives state-specific compliance content from
    const states = getStates();
  const conditionSlugs = getConditionSlugs();
  for (const state of states) {
    // A held state's hub and condition pages are noindex (lib/held-states.js), and a
    // noindex URL does not belong in the sitemap.
    if (NOINDEX_HELD_STATES.has(state.slug)) continue;
    urls.push(url(`/${state.slug}/`, 0.9, 'weekly'));
    // 2026-08-12: online-doctor-visits pages retired site-wide (301 to state hub,
    // see vercel.json). They were 90-94% Jaccard-similar across states — the same
    // duplication signature behind the May 2026 deindexing event — and every hub
    // outperformed its own online-doctor-visits page in Search Console.
    for (const cond of conditionSlugs) {
      // National-only conditions: never emit a state-prefixed variant
      // Exception (2026-11-03): /co/altitude-sickness-treatment-online/ is a hand-built,
      // Colorado-only page (see CoAltitudeSicknessTreatmentOnline.js). Every other state
      // stays out of the sitemap for these conditions.
      if (NATIONAL_ONLY_CONDITIONS.has(cond) && !(state.slug === 'co' && cond === 'altitude-sickness-treatment-online')) continue;
      const href = stateConditionHref(state.slug, cond);
      if (!href) continue;
      urls.push(url(href, 0.8, 'weekly'));
    }
  }

  // 3b) Paused states: the short notice page at /{state}/ is the only page left.
  for (const state of getPausedNoticeStates()) urls.push(url(`/${state.slug}/`, 0.5, 'weekly', state.pausedOn));

  // 4) National condition pages (/{condition}/)
  for (const cond of conditionSlugs) {
    urls.push(url(`/${cond}/`, 0.8, 'weekly'));
  }

  // 5) Insurance hubs (/insurance/{insurer}/)
  for (const insurerSlug of Object.keys(INSURERS)) {
    const p = `/insurance/${insurerSlug}/`;
    if (!isRetiredInsuranceUrl(p)) urls.push(url(p, 0.95, 'weekly'));
  }

  // 6) Insurer × state pages (/insurance/{insurer}/{state}/)
  for (const [insurerSlug, stateList] of Object.entries(INSURER_STATES)) {
    for (const stateSlug of stateList) {
      const p = `/insurance/${insurerSlug}/${stateSlug}/`;
      if (!isRetiredInsuranceUrl(p)) urls.push(url(p, 0.9, 'weekly'));
    }
  }

  // 7) Insurer × condition national pages (/insurance/{insurer}/{condition}/) — 30 pages
  const insuranceConditionSlugs = Object.keys(INSURANCE_CONDITIONS);
  // Insurers flagged conditionMatrix: false have hub + state pages only, so the
  // insurer x condition and insurer x state x condition URLs do not exist for them.
  const hasConditionMatrix = (slug) => INSURERS[slug]?.conditionMatrix !== false;
  for (const insurerSlug of Object.keys(INSURERS)) {
    if (!hasConditionMatrix(insurerSlug)) continue;
    for (const condSlug of insuranceConditionSlugs) {
      const p = `/insurance/${insurerSlug}/${condSlug}/`;
      if (!isRetiredInsuranceUrl(p)) urls.push(url(p, 0.85, 'weekly'));
    }
  }

  // 8) Insurer × state × condition triple-matrix pages — the biggest bucket
  for (const [insurerSlug, stateList] of Object.entries(INSURER_STATES)) {
    if (!hasConditionMatrix(insurerSlug)) continue;
    for (const stateSlug of stateList) {
      for (const condSlug of insuranceConditionSlugs) {
        const p = `/insurance/${insurerSlug}/${stateSlug}/${condSlug}/`;
        if (!isRetiredInsuranceUrl(p)) urls.push(url(p, 0.8, 'weekly'));
      }
    }
  }

  // 8b) Aetna × California expansion conditions — 50 new pages (May 17, 2026)
  //     Scoped to California only. Each entry in AETNA_CA_CONDITION_DETAILS has
  //     no overlap with INSURANCE_CONDITIONS so we never double-list.
  const baseCondSet = new Set(insuranceConditionSlugs);
  for (const condSlug of Object.keys(AETNA_CA_CONDITION_DETAILS)) {
    if (baseCondSet.has(condSlug)) continue; // safety guard against accidental overlap
    const p = `/insurance/aetna/california/${condSlug}/`;
    if (!isRetiredInsuranceUrl(p)) urls.push(url(p, 0.85, 'weekly'));
  }

  // 9) Cost-comparison pages (/cost/{slug}/)
  for (const slug of COST_PAGE_SLUGS) {
    urls.push(url(`/cost/${slug}/`, 0.8, 'monthly'));
  }
  // Static route (not in COST_PAGE_SLUGS): data-led urgent care cost page.
  urls.push(url('/cost/urgent-care-cost-without-insurance/', 0.8, 'monthly'));
  // Static route (not in COST_PAGE_SLUGS): flu total-cost page (lib/condition-cost-data.js).
  urls.push(url('/cost/flu-treatment-cost/', 0.8, 'monthly'));
  // Static route (not in COST_PAGE_SLUGS): ER visit cost page (lib/condition-cost-data.js).
  urls.push(url('/cost/er-visit-cost-without-insurance/', 0.8, 'monthly'));

  // 10) Platform-comparison pages (/compare/{competitor}/)
  for (const slug of COMPARE_PAGE_SLUGS) {
    urls.push(url(`/compare/${slug}/`, 0.8, 'monthly'));
  }

  // 11) Symptom-led landing pages — REMOVED 2026-07-18
  // Entire /symptoms/* cluster retired. All slugs now 301 via vercel.json to
  // the winning sibling (mostly /cost/* and /health-guides/*).

  // 12) Use-case landing pages (/use-case/{slug}/)
  for (const slug of USE_CASE_PAGE_SLUGS) {
    urls.push(url(`/use-case/${slug}/`, 0.8, 'monthly'));
  }

  // 12b) UTI deep-dive FAQ pages (/faq/deep-dive/{slug}/), one per served state.
  // A held state's page is noindex (lib/held-states.js), so it is left out.
  for (const page of FAQ_PAGES) {
    if (NOINDEX_HELD_STATES.has(page.stateSlug)) continue;
    urls.push(url(`/faq/deep-dive/${page.slug}/`, 0.6, 'monthly'));
  }

  // 13) Health guides (/health-guides/{slug}/)
  //     Served as static HTML from /public/health-guides/{slug}/index.html.
  //     Auto-discovered at build time so new guides are listed without
  //     having to edit this file.
  try {
    const guidesRoot = path.join(process.cwd(), 'public', 'health-guides');
    const entries = fs.readdirSync(guidesRoot, { withFileTypes: true });
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      const indexPath = path.join(guidesRoot, e.name, 'index.html');
      if (fs.existsSync(indexPath)) {
        urls.push(url(`/health-guides/${e.name}/`, 0.85, 'monthly', guideLastmod(indexPath)));
      }
    }
  } catch (err) {
    console.warn('[sitemap] could not enumerate /public/health-guides:', err.message);
  }

  // 13b) Affordability guides (/health-guides/affordability/{slug}/)
  //     Nested one level below the main library; enumerated separately so the
  //     'Paying for Care in America' section is discoverable.
  try {
    const affRoot = path.join(process.cwd(), 'public', 'health-guides', 'affordability');
    const affEntries = fs.readdirSync(affRoot, { withFileTypes: true });
    for (const e of affEntries) {
      if (!e.isDirectory()) continue;
      const indexPath = path.join(affRoot, e.name, 'index.html');
      if (fs.existsSync(indexPath)) {
        urls.push(url(`/health-guides/affordability/${e.name}/`, 0.8, 'monthly', guideLastmod(path.join(affRoot, e.name, 'index.html'))));
      }
    }
  } catch (err) {
    console.warn('[sitemap] could not enumerate /health-guides/affordability:', err.message);
  }

  // Existing FluHub pages live under /public, not app routes. Include only
  // real, indexable, same-origin canonicals; reuse source dates, never build time.
  const listed = new Set(urls.map(entry => entry.url));
  for (const entry of getFluHubSitemapEntries(path.join(process.cwd(), 'public'), SITE)) {
    const record = url(entry.path, 0.85, 'weekly', guideLastmod(entry.file));
    if (!listed.has(record.url)) {
      urls.push(record);
      listed.add(record.url);
    }
  }

  return urls;
}
