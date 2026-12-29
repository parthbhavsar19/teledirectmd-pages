// ─── Insurance data: states where we accept insurance ───
// This is the SINGLE SOURCE OF TRUTH for all pages that reference insurance.
// Keep in sync with InsuranceClient.js (which has its own copy for client-side rendering).
// The recurring Mon/Wed/Fri monitoring task updates both this file and InsuranceClient.js.
//
// 2026-06-18 sync (commit: sync/insurance-data-2026-06-18):
//   Source of truth: Payor Enrollment Tracking Sheet
//   https://docs.google.com/spreadsheets/d/1CQEc1pok1h-kUYFV8RkUIv1MpVymcjNf1gyXxu79yEk/edit
//   Reconciled against signed contract PDFs and Notion Insurance Payor Enrollment DB.
//
// 2026-08-26 sync (manual):
//   Added three newly-active payers per the Payor Enrollment Tracking Sheet:
//     - AZ Blue Cross Blue Shield (active 2026-07-01)
//     - MI Blue Cross Blue Shield (active 2026-06-08)
//     - WA Aetna (active 2026-06-17)
//
// 2026-09-26 sync (manual):
//   CA Anthem Blue Cross active effective 2026-09-23 (PPO, Indemnity,
//   Medicare PPO). BCBS family now 8 states.
//
// 2026-11-21 contract check (PR 257): every row re-checked against the signed
//   contract PDFs (Drive folder "Payor Insurance Contracts from Erin"), the
//   Payor Enrollment Tracking Sheet and the Nov 20 payer contract review.
//   A payer is listed only with a signed, in-force contract or a sheet row that
//   is active with a stated approval. Removed: Florida Blue FL (billing IDs only,
//   no contract), UHC FL, LA and MI (unsigned, awaiting UHC reissue), BCBS MI (no
//   signed agreement; the file in Drive is a copy of the Aetna MI contract), UHC TN
//   (signed appendix is TennCare, CoverKids and Community Plan MA only, no
//   commercial). Plan and date fixes are marked inline. Curative rows rest on
//   Curative's own directory confirmations (18 states, Nov 2 to Nov 20).
//
// Plan-type policy:
//   - Surface "PPO, HMO, EPO, POS, Medicare Advantage" by default
//   - State-specific exclusions captured in `plans` (long) and `planSummary` (short)
//   - Medicaid, Managed Medicaid, CHIP, MME, and D-SNP are NEVER surfaced — sitewide exclusion
//     rendered separately by lib/medicaid-exclusion.js
//
// Plan fields:
//   - plans:        Long label (inline text on state-condition pages). Includes state exclusions.
//   - planSummary:  Short label (cards, schema names). 5-8 words max.
//   - status:       'active' (default if absent) | 'pending' | omitted-for-closed
//   - effectiveDate: ISO date string for active rows
//   - anchor:       Slug for in-page section anchors

import stateLicensesData from '../data/state-licenses.json';
import pausedStatesData from '../data/states-paused.json';

// Signed plans by state. States paused in data/states-paused.json stay listed here
// (the plans are unchanged) and are filtered out of insuranceByState below, so no
// page offers an insured visit where visits are paused.
const plansByState = {
  AL: [
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  AZ: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-13', anchor: 'aetna-coverage' },
    // UHC AZ: the Apr 5, 2026 agreement was never countersigned; the signed
    // agreement GD46350592 is effective Aug 24, 2026 (contract check).
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, Individual Exchange, Community Plan Medicare Advantage, Doctors Plan, Navigate, Core, Charter)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-08-24', anchor: 'uhc-coverage' },
    // BCBS AZ: Exhibit B-1 marks both Medicare Advantage networks "No" (contract check).
    { name: 'Blue Cross Blue Shield of Arizona', displayName: 'BCBS of Arizona',
      plans: 'PPO, HMO, Indemnity (commercial only; Alliance, Neighborhood, PimaConnect, Focus and Medicare Advantage networks not in-network)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-07-01', anchor: 'bcbs-az-coverage' },
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  CA: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, EPO, POS (excludes HMO, QPOS and Medicare Advantage plans)',
      planSummary: 'Commercial PPO/EPO/POS (no HMO or Medicare Advantage)',
      status: 'active', effectiveDate: '2026-04-30', anchor: 'aetna-coverage' },
    // UHC CA per Payor Enrollment Tracking Sheet: excludes Medi-Cal,
    // Individual Exchange, Navigate/Charter/Core.
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medi-Cal, Individual Exchange, Navigate, Charter, Core)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-05-29', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum for this jurisdiction (contract Exhibit D).
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
    // Anthem Blue Cross (California): agreement effective 2026-09-23 under
    // Parth Bhavsar Medical Corporation. Provider Networks Attachment names
    // Commercial PPO, Commercial Indemnity, and Medicare PPO only. HMO,
    // Medi-Cal, Medicare Advantage HMO, and workers' comp are not included.
    { name: 'Anthem Blue Cross', displayName: 'Anthem Blue Cross',
      plans: 'Commercial PPO, Indemnity, and Medicare Advantage PPO (HMO, EPO, and Medi-Cal not included)',
      planSummary: 'PPO, Indemnity + Medicare PPO (no HMO)',
      status: 'active', effectiveDate: '2026-09-23', anchor: 'anthem-ca-coverage' },
  ],
  CO: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-10', anchor: 'aetna-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Navigate, Charter, Colorado Doctors Plan)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-03', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  DC: [
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum (contract Exhibit D). Listed in-network in Curative's
    // provider directory as of 2026-11-02.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  FL: [
    // Florida Blue removed (contract check): the sheet lists billing IDs only and
    // says the contract was not approved. UHC FL removed: not signed, awaiting
    // UHC's reissue.
    // Aetna FL: the Medicare addendum grid excludes primary care statewide (p.15),
    // so Medicare Advantage is not offered for a family physician.
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS (commercial only; Aetna Medicare plans exclude primary care in Florida)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-02-11', anchor: 'aetna-coverage' },
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum for this jurisdiction (contract Exhibit D).
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  GA: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-02-10', anchor: 'aetna-coverage' },
    { name: 'Anthem Blue Cross Blue Shield', displayName: 'Anthem Blue Cross Blue Shield',
      plans: 'BlueChoice PPO, BlueChoice HMO/POS, Blue Open Access HMO/POS, Pathway HMO plans, Medicare Advantage HMO and PPO',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-02-12', anchor: 'anthem-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, Individual Exchange, Charter, Core, Navigate, Group PPO Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-03', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan. GA members reach the network through
    // Curative's Cigna Healthcare PPO wrap; TeleDirectMD contracts directly with Curative.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  IL: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-11', anchor: 'aetna-coverage' },
    { name: 'Blue Cross Blue Shield of Illinois', displayName: 'Blue Cross Blue Shield of Illinois',
      plans: 'Blue Choice PPO, Broad PPO, HPN EPO, Medicare Advantage PPO and HMO',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-02', anchor: 'bcbs-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      // UHC IL contract excludes Medicare Advantage (NPA Sec 2)
      plans: 'PPO, HMO, EPO, POS (commercial only; Medicare Advantage is not in-network in Illinois)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-04-12', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  IN: [
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum for this jurisdiction (contract Exhibit D).
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  KY: [
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  LA: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-06-15', anchor: 'aetna-coverage' },
    // UHC LA removed (contract check): not signed, awaiting UHC's reissue.
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum for this jurisdiction (contract Exhibit D).
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  MD: [
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum (contract Exhibit D). Listed in-network in Curative's
    // provider directory as of 2026-11-02.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  MI: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-27', anchor: 'aetna-coverage' },
    // UHC MI removed (contract check): not signed, awaiting UHC's reissue.
    // BCBS MI removed: no signed BCBSM agreement in hand; the sheet's last note
    // (Aug 11) says final stages of approval.
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  MN: [
    // Aetna in Minnesota is the Allina Health | Aetna joint venture
    { name: 'Allina Health | Aetna', displayName: 'Allina Health | Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-31', anchor: 'allina-aetna-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      // UHC MN contract is Commercial only (MA not selected)
      plans: 'PPO, HMO, EPO, POS (commercial only; Medicare Advantage not in-network in Minnesota)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-03-29', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  MS: [
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  NC: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-17', anchor: 'aetna-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, Individual Exchange, Dual Complete and Group PPO Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-14', anchor: 'uhc-coverage' },
  ],
  NJ: [
    // UHC NJ commercial and Medicare Advantage come through the individual
    // agreement GD46470335, effective 2026-04-21 (contract check). The group
    // agreement GD46402670 is Medicaid-only and was voided.
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, CHIP, Oxford Metro, Community Plan and Group PPO Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-04-21', anchor: 'uhc-coverage' },
  ],
  NV: [
    // Curative: employer-sponsored plan, national contract. Listed in-network in
    // Curative's provider directory for this state as of 2026-10-29.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  OH: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-25', anchor: 'aetna-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Ohio Medicaid, Individual Exchange, Group PPO Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      // UHC OH agreement effective 2026-03-29 (p.50, contract check).
      status: 'active', effectiveDate: '2026-03-29', anchor: 'uhc-coverage' },
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum (contract Exhibit D). Listed in-network in Curative's
    // provider directory as of 2026-11-02.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  OK: [
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, Individual Exchange, Group PPO Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-30', anchor: 'uhc-coverage' },
  ],
  PA: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-05-08', anchor: 'aetna-coverage' },
    // Highmark PA: the welcome letter approves only the Traditional Indemnity
    // Participating network; no Medicare attachment (contract check).
    { name: 'Highmark Blue Cross Blue Shield', displayName: 'Highmark Blue Cross Blue Shield',
      plans: 'Traditional Indemnity plans only (other Highmark networks, including Medicare Advantage, not in-network)',
      planSummary: 'Traditional Indemnity only',
      status: 'active', effectiveDate: '2025-12-01', anchor: 'highmark-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Medicaid, CHIP, Medicare Select)',
      planSummary: 'Commercial + Medicare Advantage',
      // UHC PA agreement effective 2026-03-24 (p.3, contract check).
      status: 'active', effectiveDate: '2026-03-24', anchor: 'uhc-coverage' },
  ],
  TN: [
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-02-24', anchor: 'aetna-coverage' },
    // UHC TN removed (contract check): the signed appendix (p.33) covers only
    // TennCare Medicaid, CoverKids and Community Plan MA, which the site never
    // surfaces. There is no UHC commercial contract for Tennessee.
  ],
  TX: [
    // BCBS TX: Texas is surfaced as commercial only (Parth, Nov 2026). The signed
    // networks are Blue Choice PPO, Blue Essentials HMO and Blue Advantage HMO
    // (p.38-39); HealthSelect is not named in the contract (contract check).
    { name: 'Blue Cross Blue Shield of Texas', displayName: 'BCBS of Texas',
      plans: 'Blue Choice PPO, Blue Essentials HMO, Blue Advantage HMO (commercial plans only)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-02-18', anchor: 'bcbs-coverage' },
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      // UHC TX contract excludes Medicare Advantage and Individual Exchange (NPA Sec 2)
      plans: 'PPO, HMO, EPO, POS (commercial only; Medicare Advantage is not in-network in Texas)',
      planSummary: 'Commercial only (no Medicare Advantage)',
      status: 'active', effectiveDate: '2026-03-27', anchor: 'uhc-coverage' },
    // TX Aetna removed — closed for telehealth-only per 2026-06-18 Sheet reconciliation
    // Curative: employer-sponsored plan, national contract with a state
    // regulatory addendum (contract Exhibit D). Listed in-network in Curative's
    // provider directory as of 2026-11-02.
    { name: 'Curative', displayName: 'Curative',
      plans: 'Commercial PPO, EPO, and self-funded plans (EPO Value, EPO (PPOx), PPO (PPO+), PPO Max)',
      planSummary: 'Commercial PPO, EPO, self-funded',
      status: 'active', effectiveDate: '2026-07-07', anchor: 'curative-coverage' },
  ],
  WA: [
    { name: 'UnitedHealthcare', displayName: 'UnitedHealthcare',
      // UHC WA contract includes Medicaid and Uninsured benefit contracts; both
      // intentionally omitted from public-facing plan lists per sitewide policy.
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage (excludes Community Plan Medicare Advantage)',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-03-18', anchor: 'uhc-coverage' },
    { name: 'Aetna', displayName: 'Aetna',
      plans: 'PPO, HMO, EPO, POS, Medicare Advantage',
      planSummary: 'Commercial + Medicare Advantage',
      status: 'active', effectiveDate: '2026-06-17', anchor: 'aetna-coverage' },
  ],
};

const PAUSED_STATES = new Set(pausedStatesData.states.map((s) => s.abbr));

export const insuranceByState = Object.fromEntries(
  Object.entries(plansByState).filter(([abbr]) => !PAUSED_STATES.has(abbr))
);

// The licence is held but visits are paused (data/states-paused.json).
export function isPausedState(stateAbbr) {
  return PAUSED_STATES.has(stateAbbr);
}

export function getStateInsurance(stateAbbr) {
  return insuranceByState[stateAbbr] || null;
}

export function hasStateInsurance(stateAbbr) {
  return !!insuranceByState[stateAbbr];
}

// A license with servingPaused (see data/states-paused.json) is still held but the
// state takes no patients, so it must not read as "self-pay available".
export function isLicensedState(stateAbbr) {
  if (!stateAbbr) return false;
  const license = stateLicensesData.licenses[stateAbbr.toLowerCase()];
  return Boolean(license) && !license.servingPaused;
}

export function getInsuranceStateCount() {
  return Object.keys(insuranceByState).length;
}

// ─── Inline insurance section helpers (hybrid consolidation pattern, 2026-05-28) ───
// Used by /[slug]/[conditionSlug]/page.js to render H3-anchored payer sections
// + FAQPage Q&A + MedicalBusiness.acceptedInsurance JSON-LD inline on the
// state×condition page. Replaces the previous separate state×insurance landing
// page approach.
//
// Status values:
//   'active'  → full H3 + FAQ + JSON-LD acceptedInsurance entry rendered
//   'pending' → 'expanding payer relationships' stub only, NO affirmative coverage
//   (omitted) → silently absent — never list lost/declined contracts here
//
// FTC NextMed compliance gate: never claim a payer relationship without a signed
// contract. Pending = stub. Closed contracts = silent omission (never appear in this file).

export function getActiveInsurers(stateAbbr) {
  const list = insuranceByState[stateAbbr] || [];
  return list.filter((p) => !p.status || p.status === 'active');
}

export function getPendingInsurers(stateAbbr) {
  const list = insuranceByState[stateAbbr] || [];
  return list.filter((p) => p.status === 'pending');
}

export function hasInlineInsuranceSection(stateAbbr) {
  const list = insuranceByState[stateAbbr] || [];
  return list.length > 0;
}

// ─── Coverage checker helpers (added 2026-06-18) ───
// Used by the new /insurance/ coverage checker page.

/**
 * Returns the list of unique payer display names across all active rows.
 * Useful for populating the payer dropdown in the checker UI.
 */
export function getAllActivePayerNames() {
  const names = new Set();
  for (const stateAbbr of Object.keys(insuranceByState)) {
    for (const p of getActiveInsurers(stateAbbr)) {
      names.add(p.displayName || p.name);
    }
  }
  return Array.from(names).sort();
}

/**
 * Returns the count of unique payers (collapsed across state-specific names).
 * BCBS affiliates are collapsed to one. Used for the trust strip on /insurance/.
 */
export function getUniquePayerFamilyCount() {
  const families = new Set();
  for (const stateAbbr of Object.keys(insuranceByState)) {
    for (const p of getActiveInsurers(stateAbbr)) {
      const name = (p.displayName || p.name).toLowerCase();
      if (name.includes('aetna')) families.add('aetna');
      else if (name.includes('blue') || name.includes('bcbs') || name.includes('highmark') || name.includes('anthem') || name.includes('florida blue')) families.add('bcbs');
      else if (name.includes('united')) families.add('uhc');
      else families.add(name);
    }
  }
  return families.size;
}


// ─── Payer-family helpers (added 2026-06-18 for consolidation sweep) ───────────
// Used by /insurance/{family}/ hub pages and the dynamic state-count claims
// scattered across compare/, cost/, use-case/, symptoms/, and the payer hubs.
//
// Family detection collapses BCBS affiliates (Florida Blue, Anthem, Highmark,
// BCBS-IL, BCBS-TX, BCBS-AZ) into one logical 'bcbs' family for counting and
// linking purposes. Allina | Aetna is part of the 'aetna' family.

const PAYER_FAMILY_PATTERNS = {
  aetna: /\b(aetna|allina)\b/i,
  bcbs: /\b(blue cross|bcbs|anthem|highmark|florida blue)\b/i,
  uhc: /\b(unitedhealthcare|united healthcare|uhc)\b/i,
  curative: /\bcurative\b/i,
};

/**
 * Returns true if a payer object belongs to the given family ('aetna','bcbs','uhc').
 */
export function isPayerInFamily(payer, family) {
  if (!payer || !PAYER_FAMILY_PATTERNS[family]) return false;
  const name = payer.displayName || payer.name || '';
  return PAYER_FAMILY_PATTERNS[family].test(name);
}

/**
 * Returns the array of state abbreviations where a given payer family has an
 * active contract. Pending stubs are NOT counted. Used everywhere the site
 * previously hardcoded "Aetna in 10 states" etc.
 */
export function getPayerFamilyStates(family) {
  const states = [];
  for (const [stateAbbr, list] of Object.entries(insuranceByState)) {
    const hasFamily = (list || []).some(
      (p) => isPayerInFamily(p, family) && (!p.status || p.status === 'active')
    );
    if (hasFamily) states.push(stateAbbr);
  }
  return states.sort();
}

/**
 * Convenience: just the count.
 */
export function getPayerFamilyStateCount(family) {
  return getPayerFamilyStates(family).length;
}

/**
 * Returns the alphabetized list of full state names for a payer family.
 * Used for SEO copy ("Arizona, California, Colorado, ...").
 */
export function getPayerFamilyStateNames(family) {
  const STATE_NAMES = {
    AZ:'Arizona', CA:'California', CO:'Colorado', FL:'Florida', GA:'Georgia',
    IL:'Illinois', LA:'Louisiana', MI:'Michigan', MN:'Minnesota', NC:'North Carolina',
    NJ:'New Jersey', OH:'Ohio', OK:'Oklahoma', PA:'Pennsylvania', TN:'Tennessee',
    TX:'Texas', WA:'Washington',
  };
  return getPayerFamilyStates(family).map((s) => STATE_NAMES[s] || s);
}
