#!/usr/bin/env node
/**
 * Guards the enumerated state lists against drift on a state launch.
 *
 * Why this exists: the Alaska launch swept state *counts* ("43 states" ->
 * "44 states") across 60 files, but could not catch lists that enumerate states
 * by NAME, because those contain no number to match on. The FAQ shipped saying
 * "44 U.S. states plus the District of Columbia" directly above a list of 43.
 * The same bug had already shipped for Vermont in June and Virginia in July and
 * gone unnoticed for two months.
 *
 * Two assertions per list:
 *   1. every served state in data/states.json appears
 *   2. no state we do NOT serve appears
 *
 * (2) matters because the inverse bug also shipped: Hawaii was named in
 * "states we do not serve" copy while 62 Hawaii pages were live and ranking.
 *
 * Runs in prebuild, so a miss fails the Vercel build instead of reaching prod.
 * Adding a state? If this fails, add the state to the named file. Do not add an
 * exemption unless the list genuinely should not be exhaustive.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ALL_US = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois',
  'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana',
  'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah',
  'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];

/**
 * Files that must enumerate every served state.
 * `section` scopes the check to one region of the file, so unrelated state
 * mentions elsewhere in the same file do not produce false passes or failures.
 */
const LISTS = [
  { file: 'app/faq/page.js',
    section: /plus the District of Columbia:[\s\S]{0,1600}/ },
  { file: 'app/faq/FAQClient.js',
    section: /Alabama,[\s\S]{0,1600}/ },
  { file: 'app/faq/deep-dive/page.js',
    section: /abbr: 'al'[\s\S]{0,4000}/ },
  // app/components/UtiAntibioticsPage.js was removed from this list on
  // 2026-10-13: its state chips were replaced by a link to /states-we-serve/,
  // so there is no hand-typed enumeration left to drift.
  // app/who-we-serve/[segment]/UninsuredAffordableCarePage.js was removed from
  // this list on 2026-09-10: it now renders its state list straight from
  // data/states.json, so there is no hand-typed enumeration left to drift.
  { file: 'data/insurance/insuranceConfig.js',
    section: /export const STATE_NAMES = \{[\s\S]*?\};/ },
];

function servedStates() {
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/states.json'), 'utf8'));
  return raw
    .map((s) => s.name)
    .filter((n) => n && !/District of Columbia|Washington,? ?D\.?C\.?/i.test(n));
}

function main() {
  const served = servedStates();
  const servedSet = new Set(served);
  const unserved = ALL_US.filter((s) => !servedSet.has(s));
  const problems = [];

  for (const { file, section } of LISTS) {
    const abs = path.join(ROOT, file);
    if (!fs.existsSync(abs)) { problems.push(`${file}: file not found`); continue; }

    const full = fs.readFileSync(abs, 'utf8');
    const m = full.match(section);
    if (!m) { problems.push(`${file}: section pattern did not match — update this script`); continue; }
    const scope = m[0];

    // Longest-first so "West Virginia" is not counted as "Virginia",
    // and "Washington" is not matched inside "Washington DC".
    const ordered = [...ALL_US].sort((a, b) => b.length - a.length);
    const seen = new Set();
    let hay = scope;
    for (const name of ordered) {
      const re = new RegExp(`\\b${name.replace(/ /g, '[ -]')}\\b`);
      if (re.test(hay)) {
        seen.add(name);
        hay = hay.replace(new RegExp(`\\b${name.replace(/ /g, '[ -]')}\\b`, 'g'), '');
      }
    }

    const missing = served.filter((s) => !seen.has(s));
    const wrongly = unserved.filter((s) => seen.has(s));
    if (missing.length) problems.push(`${file}: missing served state(s): ${missing.join(', ')}`);
    if (wrongly.length) problems.push(`${file}: lists state(s) we do not serve: ${wrongly.join(', ')}`);
  }

  if (problems.length) {
    console.error('\n\u2717 State list check failed\n');
    problems.forEach((p) => console.error(`  ${p}`));
    console.error(`\n  Served states (${served.length}) come from data/states.json.`);
    console.error('  Add the missing state to each file above, then rebuild.\n');
    process.exit(1);
  }

  console.log(`\u2713 State lists: ${served.length} served states present in all ${LISTS.length} enumerated lists`);

  // ── Paused-state wording check ──
  // Most "Visits are temporarily paused in ..." lines come from lib/paused-states.js and
  // follow data/states-paused.json on their own. These files type the list by hand, so a
  // state that reopens (or a new pause) has to be edited here too.
  const PAUSED_TEXT_FILES = [
    'app/employers/page.js', 'app/faq/deep-dive/page.js', 'app/states-we-serve/page.js',
    'app/states-we-serve/StatesWeServeClient.js',
    'app/who-we-serve/[segment]/SmallBusinessOwnersPage.js', 'lib/citable-summary.js',
    'public/llms.txt', 'public/health-guides/index.html', 'public/symptom-checker/index.html',
    'public/health-guides/truck-driver-health-risks-telehealth/index.html',
  ];
  const pausedNames = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/states-paused.json'), 'utf8'))
    .states.filter((s) => s.noticePage).map((s) => s.name).sort().join(', ');
  const pausedProblems = [];
  for (const file of PAUSED_TEXT_FILES) {
    const txt = fs.readFileSync(path.join(ROOT, file), 'utf8');
    for (const m of txt.matchAll(/temporarily paused in ([A-Z][A-Za-z ,]+)\./g)) {
      const found = m[1].replace(/,? and /g, ', ').split(', ').sort().join(', ');
      if (found !== pausedNames) pausedProblems.push(`${file}: says "${m[1]}"`);
    }
  }
  if (pausedProblems.length) {
    console.error('\n\u2717 Paused-state wording check failed\n');
    pausedProblems.forEach((p) => console.error(`  ${p}`));
    console.error(`\n  data/states-paused.json (noticePage) lists: ${pausedNames || 'none'}.\n`);
    process.exit(1);
  }
  console.log(`\u2713 Paused states: hand-typed notices match data/states-paused.json in ${PAUSED_TEXT_FILES.length} files`);

  // ── Condition pages turning away a served state ──
  // Three travel pages were written in June 2026, before New York opened, and kept
  // "(excluding NY)" and "You are located in New York State" as a reason not to book
  // for two months after the October 27 launch. A served state must not be excluded.
  const abbrOf = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'data/states.json'), 'utf8'))
    .map((s) => [s.name, s.abbr]));
  const exclusionProblems = [];
  const conditionDir = path.join(ROOT, 'data/conditions');
  for (const file of fs.readdirSync(conditionDir).filter((f) => f.endsWith('.json'))) {
    const txt = fs.readFileSync(path.join(conditionDir, file), 'utf8');
    for (const name of served) {
      const who = `(?:${name}|${abbrOf.get(name)})\\b`;
      const re = new RegExp(`\\((?:excluding|except|not) [^)]*\\b${who}[^)]*\\)|"You are (?:physically )?located in ${name}\\b[^"]*"`, 'g');
      for (const m of txt.matchAll(re)) exclusionProblems.push(`data/conditions/${file}: ${m[0]}`);
    }
  }
  if (exclusionProblems.length) {
    console.error('\n\u2717 Condition pages exclude a state we serve\n');
    exclusionProblems.forEach((p) => console.error(`  ${p}`));
    console.error('\n  Served states come from data/states.json. Remove the exclusion, or the state.\n');
    process.exit(1);
  }
  console.log('\u2713 Condition pages: none exclude a served state');

  // ── Inline-count drift check ──
  // Catches stale TeleDirectMD-attributed counts like "40+ states", "41-state
  // network", "licensed in 43 states" that the enumerated-list check cannot see
  // because there is no name list to compare against. Competitor counts and
  // outside clinical/policy facts ("50 states", Medicaid "41 states + DC") are
  // allowlisted.
  const countProblems = [];

  // Files that legitimately mention non-44 state counts (competitor coverage,
  // clinical scope, CDC/policy stats). Skipped by the inline check.
  const COUNT_ALLOWLIST_PATHS = [
    'lib/compare-pages-config.js',        // competitor coverage claims
    'app/compare/',                       // competitor comparison prose
    'public/health-guides/',              // clinical facts, policy stats
    'docs/health-guides/citation-logs/',  // verbatim quotes from cited sources (e.g. CDC EPT state counts)
    'data/outbreaks/',                    // CDC outbreak reports
    'public/flu-hub/data/',               // pharmacy addresses ("48 State Rt 23")
    'scripts/check-state-coverage.js',    // this file (self-reference)
    'SETUP.md',                           // docs
  ];

  // Files that legitimately reference the historical $49 price point
  // (verbatim patient testimonials, the good-faith-estimate price-change note).
  // Everything else that mentions $49 is stale copy and must be fixed.
  const PRICE_ALLOWLIST_PATHS = [
    'data/reviews.json',                  // verbatim patient testimonials from 2025-2026
    'app/HomepageClient.js',              // renders reviews.json verbatim
    'app/good-faith-estimate/',           // historical price-change note
    'lib/cost-pages-config.js',           // unrelated competitor pricing ($49/mo subscription)
    'public/health-guides/',              // any legitimate $49 clinical reference
    'scripts/check-state-coverage.js',    // this file (self-reference)
    'memory/',                            // agent memory dumps if committed
  ];

  // File extensions to scan.
  const COUNT_EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mdx', '.md', '.json']);

  // The forbidden patterns. Each entry: label, regex, and reason.
  // The regex must be TeleDirectMD-attributable — i.e. either not qualified,
  // or explicitly TeleDirectMD-attributed. We keep it conservative on purpose:
  // false negatives are OK, false positives break the build.
  //
  // 2026-09-10: the '40+ (adj) states' rule was removed. "40+ states" is now
  // the approved brand phrasing for coverage in patient-facing copy — it does
  // not go stale on a launch, which is the whole point — so it is no longer a
  // drift signal. Stale EXACT counts (41/42/43) are still caught below.
  const FORBIDDEN = [
    { label: 'TeleDirectMD 41-state / 41 states', re: /\b41[- ]?states?\b|TeleDirectMD['\u2019]?s?\s+4[0-3]\b(?!\+)/i },
    { label: 'Licensed in 4[0-3] states (stale count)', re: /\bLicensed in 4[0-3]\s+states?\b/i },
    { label: 'TeleDirectMD.{0,60}\\b4[0-3]\\s+states', re: /TeleDirectMD[\s\S]{0,80}\b4[0-3]\s+states?\b/i },
    // 2026-10-07: exact current counts are also drift. Coverage copy says
    // "40+ states" so it survives the next launch without a sweep.
    { label: 'Exact state count (use "40+ states")', re: /\b4[4-9]\+?\s+(?:U\.S\.\s+|US\s+|licensed\s+)?states?\b|\b4[4-9]-state\b/i },
  ];

  function walk(dir, out) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.next' || entry.name === 'out') continue;
      const full = path.join(dir, entry.name);
      const rel = path.relative(ROOT, full);
      if (COUNT_ALLOWLIST_PATHS.some((p) => rel.startsWith(p))) continue;
      if (entry.isDirectory()) walk(full, out);
      else if (COUNT_EXTS.has(path.extname(entry.name))) out.push(full);
    }
  }

  const files = [];
  walk(ROOT, files);

  for (const abs of files) {
    const rel = path.relative(ROOT, abs);
    let txt;
    try { txt = fs.readFileSync(abs, 'utf8'); } catch { continue; }
    for (const { label, re } of FORBIDDEN) {
      if (re.test(txt)) {
        // Report every matching line for actionability.
        const lines = txt.split('\n');
        lines.forEach((line, i) => {
          if (re.test(line)) {
            countProblems.push(`${rel}:${i + 1}  [${label}]  ${line.trim().slice(0, 200)}`);
          }
        });
      }
    }
  }

  if (countProblems.length) {
    console.error('\n\u2717 Inline state-count check failed\n');
    countProblems.forEach((p) => console.error(`  ${p}`));
    console.error(`\n  Coverage copy uses "40+ states" (plus DC where relevant). Update the phrases above.`);
    console.error('  If a phrase legitimately refers to a competitor or outside stat,');
    console.error('  move it under an allowlisted path or reword.\n');
    process.exit(1);
  }

  console.log(`\u2713 Inline state counts: no stale 41/42/43 phrases in ${files.length} scanned files`);

  // ── Stale $49 pricing check ──
  // The self-pay fee moved from $49 to $79 on 2026-05-23. Any $49 phrase in
  // code that renders on marketing pages is either stale or wrong. Verbatim
  // patient testimonials (with the pre-May-2026 price they actually paid) live
  // in data/reviews.json and are allowlisted.
  const priceProblems = [];
  const priceFiles = [];
  function walkPrice(dir, out) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.next' || entry.name === 'out') continue;
      const full = path.join(dir, entry.name);
      const rel = path.relative(ROOT, full);
      if (PRICE_ALLOWLIST_PATHS.some((p) => rel.startsWith(p))) continue;
      if (entry.isDirectory()) walkPrice(full, out);
      else if (COUNT_EXTS.has(path.extname(entry.name))) out.push(full);
    }
  }
  walkPrice(ROOT, priceFiles);

  // Match literal '$49' as a price token — not part of $499, $4900, etc.
  const DOLLAR_49 = /\$49(?!\d)/;

  for (const abs of priceFiles) {
    const rel = path.relative(ROOT, abs);
    let txt;
    try { txt = fs.readFileSync(abs, 'utf8'); } catch { continue; }
    if (!DOLLAR_49.test(txt)) continue;
    const lines = txt.split('\n');
    lines.forEach((line, i) => {
      // Walgreens Virtual Healthcare's own $49 visit prices are sourced competitor
      // pricing on the comparison pages, not stale TeleDirectMD copy.
      if (rel === 'lib/compare-pages-config.js' && /Walgreens/.test(line)) return;
      // Published competitor telehealth prices on the doctor visit cost page
      // (Amazon One Medical video care "from $49", and the $49 to $99 range of
      // those prices), dated and sourced to each company's own site.
      if (['lib/condition-cost-data.js', 'app/cost/page.js', 'public/llms.txt'].includes(rel)
        && /One Medical|telehealth (services|prices)/.test(line)) return;
      if (DOLLAR_49.test(line)) {
        priceProblems.push(`${rel}:${i + 1}  ${line.trim().slice(0, 200)}`);
      }
    });
  }

  if (priceProblems.length) {
    console.error('\n\u2717 Stale $49 pricing check failed\n');
    priceProblems.forEach((p) => console.error(`  ${p}`));
    console.error(`\n  Canonical self-pay price is $79 (effective 2026-05-23).`);
    console.error('  Update the phrases above. If the $49 is a verbatim');
    console.error('  patient testimonial or historical note, move it under an');
    console.error('  allowlisted path.\n');
    process.exit(1);
  }

  console.log(`\u2713 Pricing: no stale $49 phrases in ${priceFiles.length} scanned files`);

  // ── Controlled-substance schedule check ──
  // Canonical TeleDirectMD policy: does not prescribe controlled substances
  // Schedule II–V via telehealth. "Schedule II–IV" is stale copy that implies
  // Schedule V is prescribable, which contradicts the actual policy. Fail the
  // build if any TDMD-scope claim regresses to II–IV. Hawaii state-template
  // historical statute discussion (about the repealed HRS §329-38.2 II–IV query
  // mandate) is legitimate and allowlisted.
  const scheduleProblems = [];
  const SCHEDULE_ALLOWLIST_PATHS = [
    'data/state-templates/hi.json',       // repealed HRS §329-38.2 (Hawaii II–IV history)
    'scripts/check-state-coverage.js',    // this file (self-reference)
    'memory/',
  ];
  const SCHEDULE_II_IV = /Schedule\s+II[\u2013\-\s]+IV\b/i;

  const scheduleFiles = [];
  function walkSchedule(dir, out) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.next' || entry.name === 'out') continue;
      const full = path.join(dir, entry.name);
      const rel = path.relative(ROOT, full);
      if (SCHEDULE_ALLOWLIST_PATHS.some((p) => rel.startsWith(p))) continue;
      if (entry.isDirectory()) walkSchedule(full, out);
      else if (COUNT_EXTS.has(path.extname(entry.name))) out.push(full);
    }
  }
  walkSchedule(ROOT, scheduleFiles);

  for (const abs of scheduleFiles) {
    const rel = path.relative(ROOT, abs);
    let txt;
    try { txt = fs.readFileSync(abs, 'utf8'); } catch { continue; }
    if (!SCHEDULE_II_IV.test(txt)) continue;
    const lines = txt.split('\n');
    lines.forEach((line, i) => {
      if (SCHEDULE_II_IV.test(line)) {
        scheduleProblems.push(`${rel}:${i + 1}  ${line.trim().slice(0, 200)}`);
      }
    });
  }

  if (scheduleProblems.length) {
    console.error('\n\u2717 Controlled-substance schedule check failed\n');
    scheduleProblems.forEach((p) => console.error(`  ${p}`));
    console.error('\n  Canonical policy: TeleDirectMD does not prescribe');
    console.error('  controlled substances Schedule II–V (all schedules that');
    console.error('  the DEA regulates for prescribing, not just II–IV).');
    console.error('  Update the phrases above from "Schedule II–IV" to');
    console.error('  "Schedule II–V". Historical statute references belong');
    console.error('  under data/state-templates/ (allowlisted).\n');
    process.exit(1);
  }

  console.log(`\u2713 Controlled substances: no stale Schedule II–IV phrases in ${scheduleFiles.length} scanned files`);

  // ── Insurer state-list sync check ──
  // Canonical in-network list for each insurer lives in
  // data/insurance/insuranceConfig.js under INSURERS.<insurer>.states.
  // Downstream files must stay in sync or state routes 404:
  //   * <hub>Client.js           <INSURER>_STATES / AETNA_STATES array
  //   * [segment]/page.js        STATE_SLUGS dict (generateStaticParams)
  //   * [segment]/[subsegment]/page.js  STATE_SLUGS dict
  //
  // Each insurer runs in one of two modes:
  //   strict  — mismatch fails the build (Aetna, BCBS)
  //   warn    — mismatch logs a warning but does not fail. Used when the
  //             config is aspirational (some states intentionally 410 in
  //             vercel.json) or the reconciliation direction is not yet
  //             decided. Flip to 'strict' once drift resolves.
  const insurerConfigTxt = fs.readFileSync(path.join(ROOT, 'data/insurance/insuranceConfig.js'), 'utf8');

  function extractCanonList(insurerKey) {
    // Match `"key": {...states: [...]` or `key: {...states: [...]`.
    const pat = new RegExp(
      `(?:^|,|\\{)\\s*(?:"${insurerKey}"|${insurerKey}):\\s*\\{[^}]*states:\\s*\\[([^\\]]+)\\]`,
      's'
    );
    const m = insurerConfigTxt.match(pat);
    return m ? m[1].match(/[A-Z]{2}/g).sort() : null;
  }

  function extractCodesFromStateSlugs(txt) {
    const m = txt.match(/STATE_SLUGS\s*=\s*\{([^}]+)\}/s);
    if (!m) return null;
    return (m[1].match(/'([A-Z]{2})'|"([A-Z]{2})"/g) || [])
      .map((s) => s.replace(/['"]/g, ''))
      .sort();
  }

  function makeHubExtractor(constName) {
    return function (txt) {
      const re = new RegExp(`${constName}\\s*=\\s*\\[([\\s\\S]*?)\\];`);
      const m = txt.match(re);
      if (!m) return null;
      return (m[1].match(/code:\s*['"]([A-Z]{2})['"]/g) || [])
        .map((s) => s.match(/[A-Z]{2}/)[0])
        .sort();
    };
  }

  const INSURER_SYNC_PLAN = [
    {
      key: 'aetna',
      label: 'Aetna',
      mode: 'strict',
      targets: [
        { path: 'app/insurance/aetna/AetnaHubClient.js',
          extractor: makeHubExtractor('AETNA_STATES'), label: 'AETNA_STATES array' },
        { path: 'app/insurance/aetna/[segment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict' },
        { path: 'app/insurance/aetna/[segment]/[subsegment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict' },
      ],
    },
    {
      key: 'blue-cross-blue-shield',
      label: 'BCBS',
      mode: 'strict',
      targets: [
        // BCBSHubClient renders its state grid inline (no BCBS_STATES const).
        { path: 'app/insurance/blue-cross-blue-shield/[segment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict' },
        // CA (Anthem Blue Cross) intentionally has no state x condition
        // fan-out: it ships as one state-specific page, per the insurance
        // consolidation rule against thin fan-out URLs.
        { path: 'app/insurance/blue-cross-blue-shield/[segment]/[subsegment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict', excludeStates: ['CA'] },
      ],
    },
    {
      key: 'united-healthcare',
      label: 'UHC',
      // NOTE: warn-mode. Config lists 17 states but production intentionally
      // 410s some UHC routes per the insurance-consolidation-2026-06-09
      // retirement (see vercel.json). Reconciliation is a decision, not a
      // mechanical fix: either shrink the config to what routing serves, or
      // build out missing routes end-to-end (STATE_SLUGS, UHC_STATES, and
      // UHCStateClient STATE_CODE_MAP + copay data). Flip to 'strict' once
      // that decision lands.
      mode: 'warn',
      targets: [
        { path: 'app/insurance/united-healthcare/UHCHubClient.js',
          extractor: makeHubExtractor('UHC_STATES'), label: 'UHC_STATES array' },
        { path: 'app/insurance/united-healthcare/[segment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict' },
        { path: 'app/insurance/united-healthcare/[segment]/[subsegment]/page.js',
          extractor: extractCodesFromStateSlugs, label: 'STATE_SLUGS dict' },
      ],
    },
  ];

  const strictProblems = [];
  const warnProblems = [];

  for (const plan of INSURER_SYNC_PLAN) {
    const canon = extractCanonList(plan.key);
    if (!canon) {
      strictProblems.push(`  Could not parse canonical INSURERS[${plan.key}].states from data/insurance/insuranceConfig.js`);
      continue;
    }
    let planClean = true;
    for (const t of plan.targets) {
      const txt = fs.readFileSync(path.join(ROOT, t.path), 'utf8');
      const codes = t.extractor(txt);
      if (!codes) {
        (plan.mode === 'strict' ? strictProblems : warnProblems).push(
          `  ${t.path}  — could not parse ${t.label}`
        );
        planClean = false;
        continue;
      }
      const excluded = t.excludeStates || [];
      const missing = canon.filter((c) => !codes.includes(c) && !excluded.includes(c));
      const extra = codes.filter((c) => !canon.includes(c));
      if (missing.length || extra.length) {
        const line =
          `  ${t.path}  — ${t.label} out of sync with INSURERS[${plan.key}].states.\n` +
          `    missing: [${missing.join(', ')}]  extra: [${extra.join(', ')}]`;
        (plan.mode === 'strict' ? strictProblems : warnProblems).push(line);
        planClean = false;
      }
    }
    if (planClean) {
      console.log(
        `\u2713 Insurer state-list sync (${plan.label}): [${canon.join(', ')}] matches in all ${plan.targets.length} downstream files`
      );
    }
  }

  if (warnProblems.length) {
    console.warn('\n\u26a0 Insurer state-list sync warnings (non-fatal)\n');
    warnProblems.forEach((p) => console.warn(p));
    console.warn(
      '\n  These insurers are in warn-mode. Either shrink the config to match\n' +
      '  what routing actually serves, or build out the missing routes end-to-end.\n' +
      "  Then flip the plan entry to mode: 'strict' in scripts/check-state-coverage.js.\n"
    );
  }

  if (strictProblems.length) {
    console.error('\n\u2717 Insurer state-list sync check failed\n');
    strictProblems.forEach((p) => console.error(p));
    console.error('\n  Update each out-of-sync file to match the canonical');
    console.error('  INSURERS[<insurer>].states list in data/insurance/insuranceConfig.js.\n');
    process.exit(1);
  }
}

main();
