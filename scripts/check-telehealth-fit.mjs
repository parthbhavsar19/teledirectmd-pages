// Guard: every condition page must show its "when telehealth is appropriate"
// section, with every red flag, and with no half-sentence left where the state
// name was taken out.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { getTelehealthFit } from '../lib/telehealth-fit.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'data', 'conditions');
const slugs = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.startsWith('_'));

for (const file of slugs) {
  const condition = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const fit = getTelehealthFit(condition);
  assert(fit.good.length > 0, `${file}: no "good fit" list, the section would not show`);
  assert(fit.bad.length > 0, `${file}: no red-flag list, the section would not show`);
  assert.equal(fit.bad.length, condition.telehealthEligibility.redFlags.items.length, `${file}: red flags dropped`);
  assert(fit.disclaimer, `${file}: no red-flag disclaimer`);
}

const component = fs.readFileSync(path.join(root, 'app/components/ConditionPageRedesign.js'), 'utf8');
assert.match(component, /getTelehealthFit\(c\)/);
assert.doesNotMatch(component, /fit\.(good|bad)\.slice/);

// The national pages drop "{state}", so the location line needs its own wording.
const getData = fs.readFileSync(path.join(root, 'lib/get-data.js'), 'utf8');
assert.match(getData, /Located in \\\{state\\\}/);

console.log(`Telehealth section check passed (${slugs.length} condition pages).`);
