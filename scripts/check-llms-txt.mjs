#!/usr/bin/env node
// Keeps public/llms.txt complete and well-formed.
//
// Why this exists: llms.txt was hand-edited one line per new page, and by
// 2026-11-30 it listed 42 of the 165 health guides and 7 of the 25 cost pages.
// This script compares the file with what the repo actually publishes.
//
//   node scripts/check-llms-txt.mjs          strict: exit 1 on any problem
//   node scripts/check-llms-txt.mjs --warn   report, always exit 0 (used in prebuild)
//   node scripts/check-llms-txt.mjs --fix    add missing health guides from their
//                                            library card, then check
//
// Format follows llmstxt.org (v2, August 2026): one H1, a blockquote summary,
// free text, then H2 sections whose list items are `- [Title](URL): note`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'public/llms.txt');
const SITE = 'https://teledirectmd.com';
const args = new Set(process.argv.slice(2));
const FIX = args.has('--fix');
const WARN = args.has('--warn');

// Library topic id (public/health-guides/index.html) -> llms.txt section heading.
const TOPIC_HEADINGS = {
  'acute-and-urgent-care': 'Health Guides: Acute and urgent care',
  'sexual-health-and-stis': 'Health Guides: Sexual health and STIs',
  'men-s-and-women-s-health': "Health Guides: Men's and women's health",
  'skin-conditions': 'Health Guides: Skin conditions',
  'chronic-conditions-and-medication-management': 'Health Guides: Chronic conditions and medication',
  'travel-medicine': 'Health Guides: Travel medicine',
  'lifestyle-and-specialty': 'Health Guides: Lifestyle and specialty',
  'at-home-testing': 'Health Guides: At-home testing',
  'ai-in-medicine': 'Health Guides: AI in medicine',
  'telehealth-evidence': 'Health Guides: Telehealth evidence',
  affordability: 'Health Guides: Paying for care',
  'pediatric-care': 'Health Guides: Pediatric care',
};

const ITEM = /^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\)(?:: (\S.*))?$/;

function decode(s) {
  return s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&middot;/g, '·')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+[—–]\s+/g, ', ')
    .replace(/[—–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

// Every published guide folder: /health-guides/<slug>/ and nested ones.
function guideFolders() {
  const base = path.join(ROOT, 'public/health-guides');
  const out = [];
  const walk = (dir, rel) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const r = rel ? `${rel}/${e.name}` : e.name;
      const full = path.join(dir, e.name);
      if (fs.existsSync(path.join(full, 'index.html'))) out.push(`${SITE}/health-guides/${r}/`);
      walk(full, r);
    }
  };
  walk(base, '');
  return out;
}

// Title, one-line description and topic for each guide, from its library card.
function guideCards() {
  const html = fs
    .readFileSync(path.join(ROOT, 'public/health-guides/index.html'), 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '');
  const sections = [...html.matchAll(/<section class="lib-section" id="([^"]+)"/g)].map((m) => [m.index, m[1]]);
  const cards = new Map();
  for (const m of html.matchAll(/<article class="g-card" data-slug="([^"]+)"[\s\S]*?<\/article>/g)) {
    const topic = sections.filter(([i]) => i < m.index).pop()?.[1];
    const href = m[0].match(/href="([^"]+)"/)?.[1];
    const title = m[0].match(/class="g-title">([\s\S]*?)<\/h3>/)?.[1];
    const desc = m[0].match(/class="g-desc">([\s\S]*?)<\/p>/)?.[1];
    if (href && title) cards.set(`${SITE}${href}`, { topic, title: decode(title), desc: decode(desc || '') });
  }
  return cards;
}

function expectedUrls() {
  const groups = {};
  groups['health guide'] = guideFolders();
  groups['FluHub page'] = fs
    .readdirSync(path.join(ROOT, 'public/flu-hub'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => `${SITE}/flu-hub/${f === 'index.html' ? '' : f}`);
  groups['cost page'] = fs
    .readdirSync(path.join(ROOT, 'app/cost'), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('['))
    .map((e) => `${SITE}/cost/${e.name}/`);
  groups['condition page'] = fs
    .readdirSync(path.join(ROOT, 'data/conditions'))
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => `${SITE}/${f.replace(/\.json$/, '')}/`);
  return groups;
}

function parse(text) {
  const lines = text.split('\n');
  const problems = [];
  const urls = new Map();
  let section = null;
  if (!/^# \S/.test(lines[0] || '')) problems.push('line 1: file must start with one "# Title" heading');
  if (!lines.some((l) => l.startsWith('> '))) problems.push('missing the "> summary" blockquote under the title');
  lines.forEach((line, i) => {
    const n = i + 1;
    if (/^#{3,} /.test(line)) problems.push(`line ${n}: use "## " sections only, not deeper headings`);
    if (i > 0 && /^# /.test(line)) problems.push(`line ${n}: only one "# " heading is allowed`);
    if (/[—–]/.test(line)) problems.push(`line ${n}: em or en dash (house style uses commas, colons or hyphens)`);
    if (/^## /.test(line)) section = line.slice(3).trim();
    if (section && line.startsWith('- ')) {
      const m = line.match(ITEM);
      if (!m) {
        problems.push(`line ${n}: list item must be "- [Title](URL)" or "- [Title](URL): note"`);
        return;
      }
      if (urls.has(m[2])) problems.push(`line ${n}: duplicate link ${m[2]} (first on line ${urls.get(m[2]).line})`);
      else urls.set(m[2], { line: n, section });
    }
  });
  return { lines, problems, urls };
}

// A link into a folder this repo serves as static files must point at a real file.
function staticTargetMissing(url) {
  if (!url.startsWith(`${SITE}/`)) return false;
  const p = url.slice(SITE.length).split('#')[0];
  if (!/^\/(health-guides|flu-hub|legal|data)\//.test(p)) return false;
  const file = path.join(ROOT, 'public', p.endsWith('/') ? `${p}index.html` : p);
  return !fs.existsSync(file);
}

function insertGuides(text, missing, cards) {
  const lines = text.split('\n');
  const added = [];
  const skipped = [];
  for (const url of missing) {
    const card = cards.get(url);
    const heading = card && TOPIC_HEADINGS[card.topic];
    const start = heading ? lines.indexOf(`## ${heading}`) : -1;
    if (start === -1) {
      skipped.push(url);
      continue;
    }
    let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
    if (end === -1) end = lines.length;
    let at = end;
    while (at > start && lines[at - 1].trim() === '') at -= 1;
    lines.splice(at, 0, card.desc ? `- [${card.title}](${url}): ${card.desc}` : `- [${card.title}](${url})`);
    added.push(url);
  }
  let out = lines.join('\n');
  if (added.length) {
    const today = new Date().toISOString().slice(0, 10);
    out = out.replace(/^Last updated: \d{4}-\d{2}-\d{2}\./m, `Last updated: ${today}.`);
  }
  return { out, added, skipped };
}

let text = fs.readFileSync(FILE, 'utf8');
const expected = expectedUrls();

if (FIX) {
  const have = parse(text).urls;
  const missing = expected['health guide'].filter((u) => !have.has(u));
  const { out, added, skipped } = insertGuides(text, missing, guideCards());
  if (added.length) {
    fs.writeFileSync(FILE, out);
    text = out;
    console.log(`llms.txt: added ${added.length} health guide(s):`);
    added.forEach((u) => console.log(`  + ${u}`));
  }
  skipped.forEach((u) => console.log(`  ! no library card for ${u}; add its line by hand`));
}

const { problems, urls } = parse(text);
for (const [kind, list] of Object.entries(expected)) {
  for (const u of list) if (!urls.has(u)) problems.push(`${kind} not listed: ${u}`);
}
for (const [u, { line }] of urls) {
  if (staticTargetMissing(u)) problems.push(`line ${line}: link target does not exist in public/: ${u}`);
}

if (problems.length) {
  console[WARN ? 'warn' : 'error'](`\n${WARN ? '!' : '✗'} llms.txt: ${problems.length} problem(s)\n`);
  problems.forEach((p) => console[WARN ? 'warn' : 'error'](`  ${p}`));
  console[WARN ? 'warn' : 'error']('\n  Health guides can be added with: npm run llms:fix\n');
  if (!WARN) process.exit(1);
} else {
  console.log(`✓ llms.txt: ${urls.size} links, every guide, FluHub, cost and condition page listed`);
}
