// State-template loader + merge helpers.
// Created 2026-06-10 (Phase 2 of SEO recovery).
//
// USAGE FROM PAGE TEMPLATE:
//   import { loadStateTemplate, mergeFaqs } from '@/lib/state-template';
//   const stateTemplate = loadStateTemplate(slug);  // returns null if no template
//   if (stateTemplate) { ...inject blocks... }
//
// FALLBACK BEHAVIOR:
// If data/state-templates/{slug}.json does NOT exist, this module returns null
// and the page template falls back to current generic behavior.
//
// See data/state-templates/_schema.md for the full schema and quality bar.

import fs from 'fs';
import path from 'path';
import { assertPayerTruth, getPayerMode } from './payer-truth';
import stateLicensesData from '../data/state-licenses.json';
import { contentDate } from './content-dates';

const stateTemplatesDir = path.join(process.cwd(), 'data', 'state-templates');

/**
 * Returns true if the state's license is verified and ready for Phase 3 rollout.
 * False when the license number is missing or the record has open status flags
 * (e.g., pending application, IMLC pathway unverified, no license registry entry).
 * Source: data/state-licenses.json licenses[slug].phase3Ready.
 */
export function isStateLicensePhase3Ready(slug) {
  const license = (stateLicensesData.licenses || {})[slug];
  return Boolean(license && license.phase3Ready);
}

/**
 * Returns the state-template JSON for a given state slug, or null if no
 * template exists yet for that state. Cached per-process.
 */
const _cache = new Map();
export function loadStateTemplate(slug) {
  if (_cache.has(slug)) return _cache.get(slug);
  const filePath = path.join(stateTemplatesDir, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    _cache.set(slug, null);
    return null;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const tpl = JSON.parse(raw);
    // FTC NextMed compliance gate: payer truth check at load time.
    // Fails the build if a state JSON claims payer enrollment we don't have.
    if (tpl.stateCode && tpl.stateInsurance) {
      assertPayerTruth(tpl.stateCode, tpl.stateInsurance);
    }
    // Phase 3 readiness gate: refuse to render a state template whose license
    // has open verification flags (e.g. KS: pending application). Returns null (falls back to generic)
    // so the build doesn't crash, but the page won't render state-specific
    // license/board content with placeholder values. Add the verified license
    // number to data/state-licenses.json and set phase3Ready: true to enable.
    if (!isStateLicensePhase3Ready(slug)) {
      console.warn(`[state-template] ${slug}.json present but license not Phase 3 ready — falling back to generic. See data/state-licenses.json notes.`);
      _cache.set(slug, null);
      return null;
    }
    _cache.set(slug, tpl);
    return tpl;
  } catch (err) {
    // Be loud — bad state template should fail build, not silently render generic.
    throw new Error(`[state-template] Failed to load ${filePath}: ${err.message}`);
  }
}

/**
 * Returns true if a state has a populated template.
 */
export function hasStateTemplate(slug) {
  return loadStateTemplate(slug) !== null;
}

/**
 * Returns the per-condition override block for a given (state, condition) pair,
 * or null if no override is defined. Used to inject condition × state intersection
 * facts into the page.
 */
export function getConditionOverride(stateTemplate, conditionSlug) {
  if (!stateTemplate || !stateTemplate.conditionOverrides) return null;
  return stateTemplate.conditionOverrides[conditionSlug] || null;
}

/**
 * Date a state landing page last changed, for "Last reviewed", JSON-LD
 * dateModified and the sitemap <lastmod>.
 *
 * The stateLandingPages family date covers the shared template. A state with its
 * own template (data/state-templates/{slug}.json) is reviewed on its own schedule,
 * so its lastReviewed wins when it is later. Without this, a hub launched after the
 * family date (New York, Oct 2026) claimed a review date from before it existed.
 */
export function stateLandingDate(slug) {
  const family = contentDate('stateLandingPages');
  const tpl = loadStateTemplate(slug);
  const reviewed = tpl && typeof tpl.lastReviewed === 'string' ? tpl.lastReviewed : null;
  if (reviewed && /^\d{4}-\d{2}-\d{2}$/.test(reviewed) && reviewed > family) return reviewed;
  return family;
}

/**
 * Date a state condition page last changed, for "Last reviewed", JSON-LD
 * dateModified and the sitemap <lastmod>.
 *
 * The conditionPages family date covers the shared condition content. A
 * conditionOverrides entry can carry its own "lastReviewed" (YYYY-MM-DD) when
 * that one state page changed on its own (for example a current-season data
 * block). It wins only when it is later than the family date.
 */
export function conditionPageDate(tpl, conditionSlug) {
  const family = contentDate('conditionPages');
  const override = getConditionOverride(tpl, conditionSlug);
  const reviewed = override && typeof override.lastReviewed === 'string' ? override.lastReviewed : null;
  if (reviewed && /^\d{4}-\d{2}-\d{2}$/.test(reviewed) && reviewed > family) return reviewed;
  return family;
}

/**
 * Primary sources for a state's content (stateEpidemiology.citations), as a
 * page should list them. Each entry is { label, url, scope?, conditions? }:
 *   - "scope": "all": the hub and every condition page (state law, licensing)
 *   - "conditions": [slugs]: the hub plus only those condition pages
 *   - neither: the hub only (so an untagged citation never lands on an
 *     unrelated condition page)
 * Pass conditionSlug = null for the state hub. Only https URLs with a label
 * are returned, in template order.
 */
export function getStateSources(tpl, conditionSlug = null) {
  const list = tpl && tpl.stateEpidemiology && Array.isArray(tpl.stateEpidemiology.citations)
    ? tpl.stateEpidemiology.citations : [];
  return list.filter((c) => c && typeof c.url === 'string' && c.url.startsWith('https://')
      && typeof c.label === 'string' && c.label.trim())
    .filter((c) => conditionSlug == null || c.scope === 'all'
      || (Array.isArray(c.conditions) && c.conditions.includes(conditionSlug)));
}

/**
 * Internal links a state template asks a page to show ("relatedLinks", on the
 * template for the state hub or on a conditionOverrides entry for one condition
 * page). Only same-site paths are accepted, so a template can never add an
 * outbound or tracking link. Returns [] when there are none.
 */
export function getRelatedLinks(block) {
  if (!block || !Array.isArray(block.relatedLinks)) return [];
  return block.relatedLinks.filter(
    (l) => l && typeof l.href === 'string' && l.href.startsWith('/') && !l.href.startsWith('//')
      && typeof l.label === 'string' && l.label.trim()
  );
}

/**
 * Merge state-specific FAQ items with the condition's default FAQ items.
 * State FAQs are appended AFTER condition FAQs and also flow into the
 * FAQPage JSON-LD automatically since both consume from the same array.
 */
export function mergeFaqs(conditionFaqItems, stateTemplate, conditionSlug = null) {
  const conditionItems = dropPayerFaqsForSelfPayState(conditionFaqItems, stateTemplate);
  if (!stateTemplate) return conditionItems;
  // Condition x state questions (conditionOverrides[slug].faqs) come first,
  // then the state-wide questions.
  const override = conditionSlug ? getConditionOverride(stateTemplate, conditionSlug) : null;
  const conditionStateFaqs = override && Array.isArray(override.faqs) ? override.faqs : [];
  // hubOnly items render on the state hub page only, not on every condition page.
  const stateFaqs = Array.isArray(stateTemplate.stateFaqs) ? stateTemplate.stateFaqs.filter((f) => !(f && f.hubOnly)) : [];
  if (!conditionStateFaqs.length && !stateFaqs.length) return conditionItems;
  return [...(conditionItems || []), ...conditionStateFaqs, ...stateFaqs];
}

/**
 * True when the state template says TeleDirectMD bills no insurance there
 * (stateInsurance.mode is checked against lib/payer-truth.js at build time).
 */
export function isSelfPayOnlyState(stateTemplate) {
  return !!(stateTemplate && stateTemplate.stateInsurance
    && stateTemplate.stateInsurance.mode === 'self-pay-only');
}

// Generic condition-JSON answer that says a plan may be usable
// ("If your plan is eligible, you may be able to use insurance."). It is
// wrong in a self-pay-only state, where the state template's own FAQ and
// selfPayDisclosure say no insurance is billed.
const PAYER_MAYBE_ANSWER = /may be able to use (your )?insurance/i;

/**
 * In a self-pay-only state, drop condition FAQ items that suggest insurance
 * can be used. Used for both the visible FAQ and the FAQPage JSON-LD so the
 * two never disagree. Other states are returned unchanged.
 */
export function dropPayerFaqsForSelfPayState(items, stateTemplate) {
  if (!Array.isArray(items) || !isSelfPayOnlyState(stateTemplate)) return items;
  return items.filter((item) => !(item && PAYER_MAYBE_ANSWER.test(String(item.answer || ''))));
}

/**
 * Validates a state template meets the quality bar from _schema.md.
 * Called at build time (scripts/validate-state-templates.js) — not at render.
 * Returns an array of issue strings; empty array means PASS.
 */
export function validateStateTemplate(stateTemplate) {
  const issues = [];
  if (!stateTemplate) return ['template is null'];

  const required = [
    'stateCode', 'stateName', 'schemaVersion', 'lastReviewed', 'voiceProfile',
    'stateHero', 'stateEligibility', 'statePricing', 'stateTreatmentContext',
    'stateEpidemiology', 'stateCompliance', 'stateCities', 'stateInsurance',
    'stateFaqs', 'conditionOverrides', 'stateLegalLayer',
  ];
  for (const key of required) {
    if (!(key in stateTemplate)) issues.push(`missing required key: ${key}`);
  }

  // Saturation check — count state-name mentions across all narrative blocks
  const stateName = stateTemplate.stateName;
  if (stateName) {
    const allText = JSON.stringify(stateTemplate);
    const count = (allText.match(new RegExp(`\\b${stateName}\\b`, 'gi')) || []).length;
    if (count < 60) {
      issues.push(`state-name mention saturation low: ${count} (target: ≥60)`);
    }
  }

  // relatedLinks: same-site paths only (rendered as plain internal links)
  const linkBlocks = [['template', stateTemplate]].concat(
    Object.entries(stateTemplate.conditionOverrides || {}).map(([k, v]) => [`conditionOverrides.${k}`, v])
  );
  for (const [where, block] of linkBlocks) {
    if (block && 'relatedLinks' in block) {
      if (!Array.isArray(block.relatedLinks)) { issues.push(`${where}.relatedLinks must be an array`); continue; }
      block.relatedLinks.forEach((l, i) => {
        if (!l || typeof l.href !== 'string' || !l.href.startsWith('/') || l.href.startsWith('//')) {
          issues.push(`${where}.relatedLinks[${i}].href must be a same-site path starting with /`);
        }
        if (!l || typeof l.label !== 'string' || !l.label.trim()) issues.push(`${where}.relatedLinks[${i}].label is empty`);
      });
    }
  }

  // citations: https URL, a label, and an optional array of condition slugs
  const cites = stateTemplate.stateEpidemiology && stateTemplate.stateEpidemiology.citations;
  if (cites !== undefined) {
    if (!Array.isArray(cites)) issues.push('stateEpidemiology.citations must be an array');
    else cites.forEach((c, i) => {
      if (!c || typeof c.url !== 'string' || !c.url.startsWith('https://')) issues.push(`stateEpidemiology.citations[${i}].url must be an https URL`);
      if (!c || typeof c.label !== 'string' || !c.label.trim()) issues.push(`stateEpidemiology.citations[${i}].label is empty`);
      if (c && 'scope' in c && c.scope !== 'all') issues.push(`stateEpidemiology.citations[${i}].scope must be "all" when present`);
      if (c && 'conditions' in c && (!Array.isArray(c.conditions) || c.conditions.some((x) => typeof x !== 'string'))) {
        issues.push(`stateEpidemiology.citations[${i}].conditions must be an array of condition slugs`);
      }
    });
  }

  // FAQ check
  if (Array.isArray(stateTemplate.stateFaqs) && stateTemplate.stateFaqs.length < 4) {
    issues.push(`stateFaqs has only ${stateTemplate.stateFaqs.length} items (target: 6)`);
  }

  // lastReviewed staleness check
  if (stateTemplate.lastReviewed) {
    const reviewed = new Date(stateTemplate.lastReviewed);
    const ageMs = Date.now() - reviewed.getTime();
    const ageDays = ageMs / (1000 * 60 * 60 * 24);
    if (ageDays > 30) {
      issues.push(`lastReviewed is ${Math.floor(ageDays)} days stale`);
    }
  }

  return issues;
}
