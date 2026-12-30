// "When telehealth is appropriate" section on the national condition pages.
//
// data/conditions/*.json stores each list as an object, { title, items }, with
// a disclaimer on the red-flag side. The redesigned page read those objects as
// plain arrays, so the section never rendered on any page from Jul 9, 2026.
// Every list item is returned: these are safety lists and must not be cut short.
export function getTelehealthFit(condition) {
  const t = (condition && condition.telehealthEligibility) || {};
  const good = t.appropriate || {};
  const bad = t.redFlags || {};
  return {
    title: t.sectionTitle || 'When telehealth is appropriate',
    good: Array.isArray(good.items) ? good.items : [],
    badTitle: bad.title || 'Better seen in person',
    bad: Array.isArray(bad.items) ? bad.items : [],
    disclaimer: bad.disclaimer || '',
  };
}
