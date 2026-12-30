// The states where visits are on a temporary hold, read from data/states-paused.json
// (noticePage: true). Every "temporarily paused" line on the site that uses this file
// updates itself when a state is moved back into data/states.json, and disappears once
// none are left. The wording says only that visits are paused.
import data from '../data/states-paused.json';

export const PAUSED_NOTICE_STATES = data.states
  .filter((s) => s.noticePage)
  .map(({ name, abbr, slug }) => ({ name, abbr, slug }));

// Pass abbreviations to narrow the list, for example the paused states where a given
// insurer is contracted. No argument means every paused state.
export function pausedStates(abbrs) {
  return abbrs ? PAUSED_NOTICE_STATES.filter((s) => abbrs.includes(s.abbr)) : PAUSED_NOTICE_STATES;
}

function joinNames(names) {
  if (names.length < 3) return names.join(' and ');
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}

// "Visits are temporarily paused in Arkansas, Colorado, ... and South Dakota." or ''.
export function pausedSentence(abbrs) {
  const list = pausedStates(abbrs);
  return list.length ? `Visits are temporarily paused in ${joinNames(list.map((s) => s.name))}.` : '';
}
