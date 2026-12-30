import { stateConditionHref } from '../../../lib/live-routes';
import { contentDate } from '../../../lib/content-dates';
import PausedStatesNote from '../../components/PausedStatesNote';
import { getStates, getConditionSlugs, getCondition, getStateBySlug, resolveConditionForState, resolveConditionNational } from '../../../lib/get-data';
import { generateJsonLd } from '../../../lib/json-ld';
import { getStateInsurance, getActiveInsurers, getPendingInsurers, hasInlineInsuranceSection } from '../../../lib/insurance-data';
import { getInsuranceLinksForConditionState } from '../../../lib/internal-links';
import { WhatDoesThisCostBlock, CompareTeleDirectMDLinkRow, CommonSymptomsBlock } from '../../components/CostCompareModules';
import { CitableSummaryBlock } from '../../components/CitableSummary';
import StatePicker from '../../components/StatePicker';
import FaqAccordion from '../../components/FaqAccordion';
import { FlCredentialBlock, FlFooterCompliance } from '../../components/FlCompliance';
import { TxComplaintNoticeLink } from '../../components/TxComplaintNotice';
import PressStrip from '../../components/PressStrip';
import CaUtiTreatmentOnline from './CaUtiTreatmentOnline';
import CaYeastInfectionTreatmentOnline from './CaYeastInfectionTreatmentOnline';
import CaBvTreatmentOnline from './CaBvTreatmentOnline';
import CaBirthControlRefillsOnline from './CaBirthControlRefillsOnline';
import CaChlamydiaTreatmentOnline from './CaChlamydiaTreatmentOnline';
import CaColdSoreTreatmentOnline from './CaColdSoreTreatmentOnline';
import CaCommonColdTreatmentOnline from './CaCommonColdTreatmentOnline';
import CaInfluenzaTreatmentOnline from './CaInfluenzaTreatmentOnline';
import CaSinusInfectionTreatmentOnline from './CaSinusInfectionTreatmentOnline';
import CaSoreThroatTreatmentOnline from './CaSoreThroatTreatmentOnline';
import CaEarPainTreatmentOnline from './CaEarPainTreatmentOnline';
import CaPinkEyeTreatmentOnline from './CaPinkEyeTreatmentOnline';
import CaAsthmaRefillsOnline from './CaAsthmaRefillsOnline';
import CaHypertensionRefillsOnline from './CaHypertensionRefillsOnline';
import CaHypothyroidismRefillsOnline from './CaHypothyroidismRefillsOnline';
import CaHyperlipidemiaRefillsOnline from './CaHyperlipidemiaRefillsOnline';
import CaDiabetesRefillsOnline from './CaDiabetesRefillsOnline';
import CaSeasonalAllergiesTreatmentOnline from './CaSeasonalAllergiesTreatmentOnline';
// 2026-05-20: wire acne + eczema for today's 20-page drip (other batch-3 derm pages
// remain off the router until their drip day to avoid burst-publish signal).
import CaAcneTreatmentOnline from './CaAcneTreatmentOnline';
import CaEczemaTreatmentOnline from './CaEczemaTreatmentOnline';

// ── Drip 3 (2026-05-25) FINAL — completes CA cohort 59/59 (dermatology + bites + refills + cosmetic) ──
import CaAcidRefluxRefillsOnline from './CaAcidRefluxRefillsOnline';
import CaAntiAgingTreatmentOnline from './CaAntiAgingTreatmentOnline';
import CaCatBiteTreatmentOnline from './CaCatBiteTreatmentOnline';
import CaDogBiteTreatmentOnline from './CaDogBiteTreatmentOnline';
import CaEpipenRefillsOnline from './CaEpipenRefillsOnline';
import CaExcessiveSweatingTreatmentOnline from './CaExcessiveSweatingTreatmentOnline';
import CaEyelashGrowthTreatmentOnline from './CaEyelashGrowthTreatmentOnline';
import CaHairLossTreatmentOnline from './CaHairLossTreatmentOnline';
import CaHeadLiceTreatmentOnline from './CaHeadLiceTreatmentOnline';
import CaMelasmaTreatmentOnline from './CaMelasmaTreatmentOnline';
import CaMigraineRefillsOnline from './CaMigraineRefillsOnline';
import CaMotionSicknessTreatmentOnline from './CaMotionSicknessTreatmentOnline';
import CaPoisonIvyOakTreatmentOnline from './CaPoisonIvyOakTreatmentOnline';
import CaScabiesTreatmentOnline from './CaScabiesTreatmentOnline';
import CaSmokingCessationTreatmentOnline from './CaSmokingCessationTreatmentOnline';
import CaTickBiteTreatmentOnline from './CaTickBiteTreatmentOnline';
import CaTineaTreatmentOnline from './CaTineaTreatmentOnline';
import CaTineaVersicolorTreatmentOnline from './CaTineaVersicolorTreatmentOnline';

// ── Drip 2 (2026-05-22): batch 2 women's/sexual + batch 3 derm + batch 1 acute ──
import CaCellulitisTreatmentOnline from './CaCellulitisTreatmentOnline';
import CaContactDermatitisTreatmentOnline from './CaContactDermatitisTreatmentOnline';
import CaDandruffTreatmentOnline from './CaDandruffTreatmentOnline';
import CaDentalPainTreatmentOnline from './CaDentalPainTreatmentOnline';
import CaDoxypepStiPreventionOnline from './CaDoxypepStiPreventionOnline';
import CaErectileDysfunctionTreatmentOnline from './CaErectileDysfunctionTreatmentOnline';
import CaGenitalHerpesTreatmentOnline from './CaGenitalHerpesTreatmentOnline';
import CaGenitalWartsTreatmentOnline from './CaGenitalWartsTreatmentOnline';
import CaGoutTreatmentOnline from './CaGoutTreatmentOnline';
import CaImpetigoTreatmentOnline from './CaImpetigoTreatmentOnline';
import CaMastitisTreatmentOnline from './CaMastitisTreatmentOnline';
import CaOralThrushTreatmentOnline from './CaOralThrushTreatmentOnline';
import CaPerformanceAnxietyTreatmentOnline from './CaPerformanceAnxietyTreatmentOnline';
import CaPsoriasisRefillsOnline from './CaPsoriasisRefillsOnline';
import CaRosaceaTreatmentOnline from './CaRosaceaTreatmentOnline';
import CaShinglesTreatmentOnline from './CaShinglesTreatmentOnline';
import CaTrichomoniasisTreatmentOnline from './CaTrichomoniasisTreatmentOnline';
import CaVaginalDrynessTreatmentOnline from './CaVaginalDrynessTreatmentOnline';
import CaViralGastroenteritisTreatmentOnline from './CaViralGastroenteritisTreatmentOnline';
// ── VT pilot cohort — 10 conditions total, cash-pay only, new state launch ──
// First 6 shipped 2026-06-04. Held 4 (PinkEye/Shingles/SinusInfection/SoreThroat)
// rewritten with deeper VT differentiation (Lyme/tick + maple-sugaring + Centor
// criteria + outdoor-rec triggers) and shipped same day to clear 50% Jaccard.
import VtUtiTreatmentOnline from './VtUtiTreatmentOnline';
import VtYeastInfectionTreatmentOnline from './VtYeastInfectionTreatmentOnline';
import VtBvTreatmentOnline from './VtBvTreatmentOnline';
import VtColdSoreTreatmentOnline from './VtColdSoreTreatmentOnline';
import VtSeasonalAllergiesTreatmentOnline from './VtSeasonalAllergiesTreatmentOnline';
import VtHypertensionRefillsOnline from './VtHypertensionRefillsOnline';
import VtPinkEyeTreatmentOnline from './VtPinkEyeTreatmentOnline';
import VtShinglesTreatmentOnline from './VtShinglesTreatmentOnline';
import VtSinusInfectionTreatmentOnline from './VtSinusInfectionTreatmentOnline';
import VtSoreThroatTreatmentOnline from './VtSoreThroatTreatmentOnline';
import VtTickBiteTreatmentOnline from './VtTickBiteTreatmentOnline'; // Pilot 2 marquee (2026-06-04) — deep-content Lyme/tick-bite page
// VT Pilot 2 remaining 9 (2026-06-08) — same cash-pay pattern, 3 accuracy flags applied:
// 2026 ACC/AHA guideline on hyperlipidemia, no false EEE Chittenden case, DoxyPEP MSM/TGW scope.
import VtInfluenzaTreatmentOnline from './VtInfluenzaTreatmentOnline';
import VtCommonColdTreatmentOnline from './VtCommonColdTreatmentOnline';
import VtEarPainTreatmentOnline from './VtEarPainTreatmentOnline';
import VtHyperlipidemiaRefillsOnline from './VtHyperlipidemiaRefillsOnline';
import VtHypothyroidismRefillsOnline from './VtHypothyroidismRefillsOnline';
import VtChlamydiaTreatmentOnline from './VtChlamydiaTreatmentOnline';
import VtDoxypepStiPreventionOnline from './VtDoxypepStiPreventionOnline';
import VtAcneTreatmentOnline from './VtAcneTreatmentOnline';
import VtCellulitisTreatmentOnline from './VtCellulitisTreatmentOnline';
import CoAltitudeSicknessTreatmentOnline from './CoAltitudeSicknessTreatmentOnline';
import { summarizeConditionState, citableSummaryToJsonLd } from '../../../lib/citable-summary';
// ── 2026-06-10 Phase 2: per-state JSON template architecture ──
// loadStateTemplate(slug) returns null when no template exists for that state,
// causing all `stateTpl && (...)` guards below to render NOTHING — pages fall
// back to current generic behavior. See data/state-templates/_schema.md.
import { loadStateTemplate, getConditionOverride, mergeFaqs, getRelatedLinks, getStateSources, conditionPageDate } from '../../../lib/state-template';
import { cprDarkCSS } from '../../../lib/redesign-dark-styles';
import { NOINDEX_HELD_STATES } from '../../../lib/held-states';

export async function generateStaticParams() {
  const states = getStates();
  const conditionSlugs = getConditionSlugs();
  const params = [];
  for (const state of states) {
    for (const cSlug of conditionSlugs) {
      // Same gate as the sitemap and the "other states" links: pilot cohorts,
      // and paths vercel.json retires before the filesystem (never served).
      if (!stateConditionHref(state.slug, cSlug)) continue;
      params.push({ slug: state.slug, conditionSlug: cSlug });
    }
  }
  return params;
}

// Per-state title, meta description and H1 for one condition page, from
// conditionOverrides[condition].{pageTitle,metaDescription,h1} in the state
// template. Lets a state page stop sharing the template title every other state
// uses (near-duplicate titles). Absent fields keep the condition defaults.
function applyStateHeadOverride(condition, override) {
  if (!condition || !override) return condition;
  const out = { ...condition };
  if (typeof override.pageTitle === 'string' && override.pageTitle.trim()) out.pageTitle = override.pageTitle;
  if (typeof override.metaDescription === 'string' && override.metaDescription.trim()) out.metaDescription = override.metaDescription;
  if (typeof override.h1 === 'string' && override.h1.trim() && condition.hero) out.hero = { ...condition.hero, h1: override.h1 };
  return out;
}

export async function generateMetadata({ params }) {
  const { slug, conditionSlug } = await params;
  const baseUrl = 'https://teledirectmd.com';
  const pageUrl = `${baseUrl}/${slug}/${conditionSlug}`;

  // ── v2 CA UTI override: hand-tuned title/description that incorporates
  //    California-specific regulatory + payor signals (Aetna, UHC).
  if (slug === 'ca' && conditionSlug === 'uti-treatment-online') {
    const caTitle = 'UTI Treatment Online in California | TeleDirectMD';
    const caDescription = 'California women: get UTI treatment. We do not treat male UTIs. Eligible patients receive care by secure video visit. Board-certified Family Medicine MD, Aetna in-network (effective 2026-04-30), UHC Commercial approved (effective 2026-05-29). CA telehealth law compliant. Self pay $79. Antibiotic stewardship, e-prescriptions to CA pharmacies.';
    return {
      title: caTitle,
      description: caDescription,
      robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
      authors: [{ name: 'Parth Bhavsar, MD' }],
      openGraph: {
        type: 'website', siteName: 'TeleDirectMD', locale: 'en_US',
        title: caTitle, description: caDescription, url: pageUrl,
        images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: 'UTI treatment in California by TeleDirectMD' }],
      },
      twitter: { card: 'summary_large_image', title: caTitle, description: caDescription, images: [`${baseUrl}/images/tdmd-og-navy.png`] },
      alternates: { canonical: pageUrl },
    };
  }

  // Colorado altitude exception (2026-11-03): altitude sickness stays national-only
  // for every other state, but /co/ is the destination itself and has its own
  // Colorado-only hand-built page, so it is indexed with a self canonical.
  // Keep this ABOVE the NATIONAL_ONLY block, and do not widen it to other states.
  if (slug === 'co' && conditionSlug === 'altitude-sickness-treatment-online') {
    const coTitle = 'Altitude Sickness Medication in Colorado: Diamox by Video | TeleDirectMD';
    const coDescription = 'Heading to Breckenridge, Vail or Leadville? A Colorado-licensed physician reviews your trip and decides if acetazolamide fits. $79 flat-fee video visit.';
    const coUrl = `${baseUrl}/co/altitude-sickness-treatment-online/`;
    return {
      title: coTitle,
      description: coDescription,
      robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
      authors: [{ name: 'Parth Bhavsar, MD' }],
      openGraph: {
        type: 'website', siteName: 'TeleDirectMD', locale: 'en_US',
        title: coTitle, description: coDescription, url: coUrl,
        images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: 'Altitude sickness prevention in Colorado by TeleDirectMD' }],
      },
      twitter: { card: 'summary_large_image', title: coTitle, description: coDescription, images: [`${baseUrl}/images/tdmd-og-navy.png`] },
      alternates: { canonical: coUrl },
    };
  }

  // NATIONAL-ONLY conditions (2026-06-14): travel-medicine and altitude-sickness have a single
  // canonical national page and no per-state clinical differentiation. State-prefixed variants
  // still render for direct/legacy links, but are marked noindex with a canonical to the national
  // page so they can never enter Google's index as near-duplicates (May 2026 deindex guard).
  const NATIONAL_ONLY_CONDITIONS = new Set([
    'travel-medicine-treatment-online',
    'altitude-sickness-treatment-online',
    'malaria-prophylaxis-treatment-online',
    'travelers-diarrhea-treatment-online',
    'oral-typhoid-vaccine-online',
  ]);
  if (NATIONAL_ONLY_CONDITIONS.has(conditionSlug)) {
    const nationalUrl = `${baseUrl}/${conditionSlug}`;
    const rawC = getCondition(conditionSlug);
    const cNat = resolveConditionNational(rawC);
    return {
      title: cNat.pageTitle,
      description: cNat.metaDescription,
      robots: { index: false, follow: true },
      authors: [{ name: 'Parth Bhavsar, MD' }],
      alternates: { canonical: nationalUrl },
    };
  }

  const state = getStateBySlug(slug);
  const rawCondition = getCondition(conditionSlug);
  const heldNoindex = NOINDEX_HELD_STATES.has(slug);
  const condition = applyStateHeadOverride(
    resolveConditionForState(rawCondition, state),
    getConditionOverride(loadStateTemplate(slug), conditionSlug),
  );

  // FL: A3 verify-link placement 3 of 3 — <link rel="related"> in <head>.
  // Statutory requirement under Fla. Stat. § 456.47(4)(c). Approved 2026-06-07.
  const flVerifyLink = state && state.abbr === 'FL'
    ? [{ rel: 'related', href: 'https://flhealthsource.gov/telehealth/', title: 'Florida Department of Health — Telehealth Provider Registry' }]
    : undefined;

  return {
    title: condition.pageTitle,
    description: condition.metaDescription,
    robots: heldNoindex
      ? { index: false, follow: true }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    authors: [{ name: 'Parth Bhavsar, MD' }],
    openGraph: {
      type: 'website',
      siteName: 'TeleDirectMD',
      locale: 'en_US',
      title: condition.pageTitle,
      description: condition.metaDescription,
      url: pageUrl,
      images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: condition.ogImageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: condition.pageTitle,
      description: condition.metaDescription,
      images: [`${baseUrl}/images/tdmd-og-navy.png`],
    },
    alternates: {
      canonical: pageUrl,
      ...(flVerifyLink ? { types: { 'application/x-fl-telehealth-registry': flVerifyLink[0].href } } : {}),
    },
    ...(flVerifyLink ? { other: { 'fl-telehealth-registry': flVerifyLink[0].href } } : {}),
  };
}


// A state-specific note shown at the end of a shared clinical section, from
// conditionOverrides[condition].sectionNotes[sectionKey] in the state template.
// Each note is a string or an array of paragraphs; absent means nothing renders.
function StateSectionNote({ override, sectionKey, stateName }) {
  const note = override && override.sectionNotes && override.sectionNotes[sectionKey];
  if (!note) return null;
  const paras = Array.isArray(note) ? note : [note];
  return (
    <aside className="tdmd-state-note" data-state-note={sectionKey}>
      <h3>In {stateName}</h3>
      {paras.map((p, i) => <p key={i}>{p}</p>)}
    </aside>
  );
}

// A dated current-season data block for one state condition page, from
// conditionOverrides[condition].currentSeason in the state template:
// { heading, asOf (YYYY-MM-DD, last day the figures cover), asOfLabel, paragraphs[] }.
// Absent means nothing renders. Figures in it go stale weekly: refresh the block
// and the override's lastReviewed together, or remove it.
function StateCurrentSeason({ override, pid }) {
  const cs = override && override.currentSeason;
  if (!cs || !cs.heading || !Array.isArray(cs.paragraphs) || cs.paragraphs.length === 0) return null;
  return (
    <section className="tdmd-section tdmd-state-current-season" id={`${pid}-current-season`}>
      <div className="tdmd-container">
        <h2>{cs.heading}</h2>
        {cs.asOf && cs.asOfLabel && (
          <p className="tdmd-current-season-asof"><em><time dateTime={cs.asOf}>{cs.asOfLabel}</time></em></p>
        )}
        {cs.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </section>
  );
}

export default async function ConditionPage({ params }) {
  const { slug, conditionSlug } = await params;

  // ── v3 Special cases: California × Condition hand-built production pages ──
  // Each renders at its canonical URL — no redirect.
  if (slug === 'ca' && conditionSlug === 'uti-treatment-online') {
    return <CaUtiTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'yeast-infection-treatment-online') {
    return <CaYeastInfectionTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'bv-treatment-online') {
    return <CaBvTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'birth-control-refills-online') {
    return <CaBirthControlRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'chlamydia-treatment-online') {
    return <CaChlamydiaTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'cold-sore-treatment-online') {
    return <CaColdSoreTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'common-cold-treatment-online') {
    return <CaCommonColdTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'influenza-treatment-online') {
    return <CaInfluenzaTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'sinus-infection-treatment-online') {
    return <CaSinusInfectionTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'sore-throat-treatment-online') {
    return <CaSoreThroatTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'ear-pain-treatment-online') {
    return <CaEarPainTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'pink-eye-treatment-online') {
    return <CaPinkEyeTreatmentOnline />;
  }
  // ── Batch 3 derm — wired progressively, drip-by-drip (2026-05-20: acne + eczema only) ──
  if (slug === 'ca' && conditionSlug === 'acne-treatment-online') {
    return <CaAcneTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'eczema-treatment-online') {
    return <CaEczemaTreatmentOnline />;
  }
  // ── Batch 4 — CA chronic refills + other conditions ──
  if (slug === 'ca' && conditionSlug === 'asthma-refills-online') {
    return <CaAsthmaRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'hypertension-refills-online') {
    return <CaHypertensionRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'hypothyroidism-refills-online') {
    return <CaHypothyroidismRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'hyperlipidemia-refills-online') {
    return <CaHyperlipidemiaRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'diabetes-refills-online') {
    return <CaDiabetesRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'seasonal-allergies-treatment-online') {
    return <CaSeasonalAllergiesTreatmentOnline />;
  }

  // ── Drip 2 (2026-05-22): 20 CA condition pages — batch 2 women's/sexual + batch 3 derm + batch 1 acute ──
  if (slug === 'ca' && conditionSlug === 'cellulitis-treatment-online') {
    return <CaCellulitisTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'contact-dermatitis-treatment-online') {
    return <CaContactDermatitisTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'dandruff-treatment-online') {
    return <CaDandruffTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'dental-pain-treatment-online') {
    return <CaDentalPainTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'doxypep-sti-prevention-online') {
    return <CaDoxypepStiPreventionOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'erectile-dysfunction-treatment-online') {
    return <CaErectileDysfunctionTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'genital-herpes-treatment-online') {
    return <CaGenitalHerpesTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'genital-warts-treatment-online') {
    return <CaGenitalWartsTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'gout-treatment-online') {
    return <CaGoutTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'impetigo-treatment-online') {
    return <CaImpetigoTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'mastitis-treatment-online') {
    return <CaMastitisTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'oral-thrush-treatment-online') {
    return <CaOralThrushTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'performance-anxiety-treatment-online') {
    return <CaPerformanceAnxietyTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'psoriasis-refills-online') {
    return <CaPsoriasisRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'rosacea-treatment-online') {
    return <CaRosaceaTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'shingles-treatment-online') {
    return <CaShinglesTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'trichomoniasis-treatment-online') {
    return <CaTrichomoniasisTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'vaginal-dryness-treatment-online') {
    return <CaVaginalDrynessTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'viral-gastroenteritis-treatment-online') {
    return <CaViralGastroenteritisTreatmentOnline />;
  }

  // ── Drip 3 (2026-05-25) FINAL: 19 CA condition pages — completes cohort 59/59 ──
  if (slug === 'ca' && conditionSlug === 'acid-reflux-refills-online') {
    return <CaAcidRefluxRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'anti-aging-treatment-online') {
    return <CaAntiAgingTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'cat-bite-treatment-online') {
    return <CaCatBiteTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'dog-bite-treatment-online') {
    return <CaDogBiteTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'epipen-refills-online') {
    return <CaEpipenRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'excessive-sweating-treatment-online') {
    return <CaExcessiveSweatingTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'eyelash-growth-treatment-online') {
    return <CaEyelashGrowthTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'hair-loss-treatment-online') {
    return <CaHairLossTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'head-lice-treatment-online') {
    return <CaHeadLiceTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'melasma-treatment-online') {
    return <CaMelasmaTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'migraine-refills-online') {
    return <CaMigraineRefillsOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'motion-sickness-treatment-online') {
    return <CaMotionSicknessTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'poison-ivy-oak-treatment-online') {
    return <CaPoisonIvyOakTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'scabies-treatment-online') {
    return <CaScabiesTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'smoking-cessation-treatment-online') {
    return <CaSmokingCessationTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'tick-bite-treatment-online') {
    return <CaTickBiteTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'tinea-treatment-online') {
    return <CaTineaTreatmentOnline />;
  }
  if (slug === 'ca' && conditionSlug === 'tinea-versicolor-treatment-online') {
    return <CaTineaVersicolorTreatmentOnline />;
  }

  // ── CO altitude exception (2026-11-03): see generateMetadata ──
  if (slug === 'co' && conditionSlug === 'altitude-sickness-treatment-online') {
    return <CoAltitudeSicknessTreatmentOnline />;
  }

  // ── VT pilot cohort (2026-06-04) ──
  if (slug === 'vt' && conditionSlug === 'uti-treatment-online') {
    return <VtUtiTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'yeast-infection-treatment-online') {
    return <VtYeastInfectionTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'bv-treatment-online') {
    return <VtBvTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'cold-sore-treatment-online') {
    return <VtColdSoreTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'seasonal-allergies-treatment-online') {
    return <VtSeasonalAllergiesTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'hypertension-refills-online') {
    return <VtHypertensionRefillsOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'pink-eye-treatment-online') {
    return <VtPinkEyeTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'shingles-treatment-online') {
    return <VtShinglesTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'sinus-infection-treatment-online') {
    return <VtSinusInfectionTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'sore-throat-treatment-online') {
    return <VtSoreThroatTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'tick-bite-treatment-online') {
    return <VtTickBiteTreatmentOnline />;
  }
  // ── VT Pilot 2 remaining 9 (2026-06-08) ──
  if (slug === 'vt' && conditionSlug === 'influenza-treatment-online') {
    return <VtInfluenzaTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'common-cold-treatment-online') {
    return <VtCommonColdTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'ear-pain-treatment-online') {
    return <VtEarPainTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'hyperlipidemia-refills-online') {
    return <VtHyperlipidemiaRefillsOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'hypothyroidism-refills-online') {
    return <VtHypothyroidismRefillsOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'chlamydia-treatment-online') {
    return <VtChlamydiaTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'doxypep-sti-prevention-online') {
    return <VtDoxypepStiPreventionOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'acne-treatment-online') {
    return <VtAcneTreatmentOnline />;
  }
  if (slug === 'vt' && conditionSlug === 'cellulitis-treatment-online') {
    return <VtCellulitisTreatmentOnline />;
  }

  const state = getStateBySlug(slug);
  const rawCondition = getCondition(conditionSlug);
  const condition = applyStateHeadOverride(
    resolveConditionForState(rawCondition, state),
    getConditionOverride(loadStateTemplate(slug), conditionSlug),
  );
  // Attach the slug so downstream helpers (e.g. citable-summary fallback)
  // can derive a clean condition name without re-reading the URL params.
  if (condition && !condition.slug) condition.slug = conditionSlug;
  const baseUrl = 'https://teledirectmd.com';
  // 2026-06-10: load state-template first so generateJsonLd can pick up its FAQs
  // and Physician credential. When stateTpl is null, JSON-LD output is unchanged.
  const _earlyStateTpl = loadStateTemplate(slug);
  const jsonLd = generateJsonLd(condition, state, _earlyStateTpl);
  const today = conditionPageDate(_earlyStateTpl, conditionSlug);
  // Same display format as the state hub ("October 27, 2026"); `today` stays ISO
  // for JSON-LD and the <time> attribute.
  const todayDisplay = new Date(`${today}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
  });
  const pid = `${slug}-${conditionSlug}`;
  const allStates = getStates();
  // Only states where this condition page is actually served.
  const otherStates = allStates
    .filter((s) => s.slug !== slug)
    .map((s) => ({ ...s, href: stateConditionHref(s.slug, conditionSlug) }))
    .filter((s) => s.href);
  // Build insurance cross-links for this condition × state combo
  const insuranceLinks = state && state.abbr ? getInsuranceLinksForConditionState(conditionSlug, state.abbr) : [];
  // ── Inline insurance sections (hybrid consolidation pattern, approved 2026-05-28) ──
  // For states with a TDMD-active payer roster, render H3-anchored sections per insurer
  // + FAQPage Q&A pairs + MedicalBusiness.acceptedInsurance JSON-LD nested below.
  // Cash-pay-only states (VT) are intentionally absent from insuranceByState — no section renders.
  // Closed/declined contracts (e.g. Cigna TX as of 2026-05-29) are NEVER listed — FTC NextMed compliance gate.
  //
  // ROLLOUT GATE (2026-06-05): TX-only first push. Other 12 states with insuranceByState entries
  // (AZ/CO/FL/GA/IL/MI/MN/NC/NJ/OH/PA/TN/WA) are gated OFF until explicitly enabled per-state.
  // FL/PA/GA will be enabled here when their cohort research drips ship (FL Mon 6/8, PA 6/15, GA 6/22).
  // The other 9 states stay gated off pending per-state payer verification.
  const INLINE_INSURANCE_ENABLED_STATES = new Set(['TX', 'FL']);
  const insuranceGateOpen = state && state.abbr && INLINE_INSURANCE_ENABLED_STATES.has(state.abbr);
  const activeInsurers = insuranceGateOpen ? getActiveInsurers(state.abbr) : [];
  const pendingInsurers = insuranceGateOpen ? getPendingInsurers(state.abbr) : [];
  const renderInlineInsurance = insuranceGateOpen && hasInlineInsuranceSection(state.abbr);

  // ── Citable summary for AI extractors (Condition × State)
  const citableSummary_AI = summarizeConditionState({ state, condition });
  const pageUrl_AI = `https://teledirectmd.com/${slug}/${conditionSlug}`;
  const citableJsonLd_AI = citableSummaryToJsonLd(citableSummary_AI, { pageUrl: pageUrl_AI, dateModified: today });

  // ── 2026-06-10 Phase 2: state-template (null when no template exists yet) ──
  // (reuses _earlyStateTpl loaded above via cache; safe to call twice)
  const stateTpl = _earlyStateTpl;
  const stateConditionOverride = getConditionOverride(stateTpl, conditionSlug);
  // Optional state-specific question and answer for the visible block at the top of
  // the page (conditionOverrides[slug].answerBlock). Pages without one keep the shared text.
  const _ab = stateConditionOverride && stateConditionOverride.answerBlock;
  const answerBlock = _ab && typeof _ab.question === 'string' && _ab.question.trim()
    && typeof _ab.answer === 'string' && _ab.answer.trim() ? _ab : null;
  // Merge state FAQs into condition FAQ items. When stateTpl is null, this is
  // a no-op pass-through, so JSON-LD generation upstream isn't affected.
  const enrichedFaqItems = mergeFaqs(condition.faq && condition.faq.items, stateTpl, conditionSlug);
  // NY UTI: the hand-written eligibility answer leads the visible FAQ.
  const citableVisibleInFaq = slug === 'ny' && conditionSlug === 'uti-treatment-online'
    && citableSummary_AI && citableSummary_AI.question && citableSummary_AI.answerText;
  const faqItemsForPage = citableVisibleInFaq
    ? [{ question: citableSummary_AI.question, answer: citableSummary_AI.answerText }, ...(enrichedFaqItems || [])]
    : enrichedFaqItems;
  const stateOpener = stateTpl && stateTpl.stateHero
    && (stateTpl.stateHero.conditionPageOpener || stateTpl.stateHero.openingParagraph);
  // The site-wide mobile bar says "Insurance accepted in select states"; on a state where
  // TeleDirectMD bills no insurance that line is misleading, so it is swapped via CSS.
  const selfPayOnlyState = !!(stateTpl && stateTpl.stateInsurance && stateTpl.stateInsurance.mode === 'self-pay-only');
  // Show the cost-comparison chart only when the condition data carries
  // comparison bars beyond TeleDirectMD's own price (UTI carries none).
  const hasPriceComparison = Array.isArray(condition.pricing && condition.pricing.comparisonBars)
    && condition.pricing.comparisonBars.some((bar) => !bar.isTdmd);


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* New York pages drop the visually hidden summary (2026-11-03): content should
          be visible, and the generic summary carries cost comparisons that are not
          qualified for a New York page. The UTI eligibility Q&A moves into the
          visible FAQ instead. Other states keep the hidden block, which no longer
          emits FAQPage markup (see CitableSummary.js). */}
      {!citableVisibleInFaq && slug !== 'ny' && (
        <CitableSummaryBlock summary={citableSummary_AI} jsonLd={citableJsonLd_AI} idSuffix={`${slug}-${conditionSlug}`} />
      )}

      {/* 0) Breadcrumb */}
      <nav className="tdmd-breadcrumbs" aria-label="Breadcrumb">
        <div className="tdmd-container" style={{ paddingTop: '0.5rem', paddingBottom: '0' }}>
          <a href="/">Home</a>
          <span className="tdmd-bc-sep" aria-hidden="true">/</span>
          <a href="/what-we-treat/">What We Treat</a>
          <span className="tdmd-bc-sep" aria-hidden="true">/</span>
          <a href={`/${slug}/`}>{state.name}</a>
          <span className="tdmd-bc-sep" aria-hidden="true">/</span>
          <span aria-current="page">{condition.conditionName}</span>
        </div>
      </nav>

      {/* 0b) Answer Block — AI snippet target */}
      <div className="tdmd-answer-block" data-speakable="true" style={{
        background: '#EAF7F8', borderLeft: '4px solid #006B73',
        padding: '1rem 1.25rem', margin: '0 0 0', lineHeight: 1.6
      }}>
        <div className="tdmd-container">
          <p style={{ margin: 0, fontWeight: 700, color: '#003E52', fontSize: '1.05rem' }}>
            {answerBlock
              ? answerBlock.question
              : <>{condition.hero.h1.replace(/\bin\b.*/, '').trim()} via telehealth in {state.name}:</>}
          </p>
          <p style={{ margin: '0.35rem 0 0', color: '#003E52', fontSize: '0.97rem' }}>
            {answerBlock
              ? answerBlock.answer
              : <>TeleDirectMD offers same-day video visits with a board-certified MD for {condition.conditionName.toLowerCase()} in {state.name}, for a flat $79 self-pay fee. A physician evaluates your symptoms, confirms the diagnosis, and sends a prescription to your local pharmacy, with no waiting room.</>}
          </p>
        </div>
      </div>

      {/* 1) Hero — 2026-08-12: rebuilt to match the national ConditionPageRedesign
          navy "cpr-hero" look (see app/components/ConditionPageRedesign.js). State
          pages were still on the pre-redesign light .tdmd-hero, which read as thin
          next to national pages. All original data bindings (toc links, benefits,
          FL compliance, ICD-10, reviewed-by line) are preserved, just restyled. */}
      <div className="cpr">
        <style dangerouslySetInnerHTML={{ __html: `
          .cpr{--navy:#003E52;--teal:#0C8F99;--teal-ink:#006B73;--gold:#E8A33D;--ink:#12303b;--muted:#5c7078;--line:#e4ecee;}
          .cpr-hero h1,.cpr-hero h2{font-family:'Fraunces',Georgia,serif;font-weight:600;letter-spacing:-0.01em;}
          .cpr-hero-wrap{max-width:1100px;margin:0 auto;padding:0 1.5rem;}
          .cpr-hero{background:linear-gradient(160deg,#012f3e 0%,#01465a 60%,#065f6b 100%);color:#fff;padding:3rem 0 3.25rem;font-family:'DM Sans',system-ui,sans-serif;}
          .cpr-hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:2.5rem;align-items:start;}
          @media(max-width:840px){.cpr-hero-grid{grid-template-columns:1fr;}}
          @media(min-width:841px){.cpr-hero-hcard{position:sticky;top:1.5rem;}}
          .cpr-hero-kicker{text-transform:uppercase;letter-spacing:.14em;font-size:.72rem;font-weight:700;color:#7fd0d8;margin:0 0 .6rem;}
          .cpr-hero h1{font-size:clamp(2rem,4.4vw,2.9rem);line-height:1.08;color:#fff;margin:0 0 .9rem;}
          .cpr-hero .sub{font-size:1.05rem;line-height:1.55;color:#d7ebee;margin:0 0 1.5rem;max-width:52ch;font-weight:650;}
          .cpr-hero .intro{font-size:.97rem;line-height:1.6;color:#bfdfe3;margin:0 0 1.5rem;max-width:56ch;}
          .cpr-hero-answer{background:rgba(255,255,255,0.08);border-left:4px solid #7fd0d8;border-radius:0 10px 10px 0;padding:.9rem 1.15rem;margin:0 0 1.5rem;}
          .cpr-hero-answer p{margin:0;color:#eaf6f7;font-size:.98rem;line-height:1.55;}
          .cpr-hero-toc-intro{color:#bfdfe3;font-size:.9rem;margin:0 0 .4rem;}
          .cpr-hero-toc{margin:0 0 1.1rem;padding-left:1.2rem;display:grid;gap:.3rem;}
          .cpr-hero-toc a{color:#9fe0e6;font-weight:700;text-decoration:underline;text-underline-offset:2px;font-size:.92rem;}
          .cpr-hero-toc a:hover{color:#fff;}
          .cpr-hero-benefits{list-style:none;padding:0;margin:0 0 1.4rem;display:grid;gap:.4rem;}
          .cpr-hero-benefits li{font-size:.93rem;color:#d7ebee;line-height:1.4;}
          .cpr-hero-benefits li::before{content:"\\2713 ";color:#7fd0d8;font-weight:800;}
          .cpr-hero-ctas{display:flex;flex-wrap:wrap;gap:.75rem;margin-bottom:1.1rem;}
          .cpr-hero-cta{display:inline-flex;align-items:center;gap:.5rem;background:var(--gold);color:#08313f;font-weight:700;padding:.85rem 1.6rem;border-radius:12px;text-decoration:none;font-size:1rem;box-shadow:0 10px 26px rgba(232,163,61,.3);transition:transform .15s,filter .15s;}
          .cpr-hero-cta:hover{transform:translateY(-1px);filter:brightness(1.05);}
          .cpr-hero-cta-outline{display:inline-flex;align-items:center;padding:.8rem 1.4rem;border-radius:12px;border:1px solid rgba(255,255,255,0.35);color:#eaf6f7;font-weight:600;text-decoration:none;font-size:.92rem;}
          .cpr-hero-cta-outline:hover{border-color:#7fd0d8;color:#7fd0d8;}
          .cpr-hero-reviewed,.cpr-hero-icd{font-size:.85rem;color:#9fc6ca;margin:.5rem 0 0;}
          .cpr-hero-author-link{color:#bfdfe3;font-weight:700;}
          .cpr-hero-hcard{background:#fff;border-radius:18px;padding:1.5rem;box-shadow:0 18px 46px rgba(0,0,0,.26);}
          .cpr-hero-hcard h2{font-size:1.1rem;color:var(--navy);margin:0 0 .1rem;font-family:'Fraunces',Georgia,serif;font-weight:600;}
          .cpr-hero-hcard .price{font-family:'Fraunces',serif;font-size:2.6rem;font-weight:600;color:var(--navy);line-height:1;margin:.4rem 0 .1rem;}
          .cpr-hero-hcard .pl{font-size:.85rem;color:var(--muted);margin:0 0 1rem;}
          .cpr-hero-hcard ul{list-style:none;margin:0;padding:0;}
          .cpr-hero-hcard li{position:relative;padding-left:1.6rem;margin:.5rem 0;font-size:.92rem;line-height:1.4;color:var(--ink);}
          .cpr-hero-hcard li::before{content:'\\2713';position:absolute;left:0;color:var(--teal);font-weight:800;}
          .cpr-hero-hcard-cta{display:block;width:100%;box-sizing:border-box;margin:1.15rem 0 0;padding:.85rem 1.25rem;border-radius:999px;background:var(--teal-ink);color:#fff;font-weight:800;font-size:1rem;text-align:center;text-decoration:none;box-shadow:0 8px 22px rgba(0,107,115,.30);transition:background .15s,transform .15s;}
          .cpr-hero-hcard-cta:hover,.cpr-hero-hcard-cta:focus{background:var(--navy);transform:translateY(-1px);color:#fff;}
          .cpr-hero-hcard-note{margin:.6rem 0 0;font-size:.8rem;color:var(--muted);text-align:center;}
        ${cprDarkCSS}
        ` }} />
        <section className="cpr-hero" id={`${pid}-hero`}>
          <div className="cpr-hero-wrap cpr-hero-grid">
            <div>
              <p className="cpr-hero-kicker">{condition.conditionName} &middot; Online Treatment in {state.name}</p>
              <h1 data-speakable="true">{condition.hero.h1}</h1>
              <p className="sub" data-speakable="true">{condition.hero.subtitle}</p>
              {condition.hero.quickAnswer && (
                <div className="cpr-hero-answer" data-speakable="true">
                  <p>{condition.hero.quickAnswer}</p>
                </div>
              )}
              <p className="intro">{condition.hero.introParagraph}</p>

              <p className="cpr-hero-toc-intro"><strong>Quick navigation:</strong></p>
              <ul className="cpr-hero-toc">
                {condition.hero.tocLinks.map((link) => (
                  <li key={link.href}>
                    <a href={`#${pid}-${link.href}`}>{link.label}</a>
                  </li>
                ))}
              </ul>

              <ul className="cpr-hero-benefits">
                {condition.hero.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="cpr-hero-ctas">
                <a href="/book-online/" className="cpr-hero-cta">Book a Visit, {condition.pricing && condition.pricing.visitPrice ? condition.pricing.visitPrice : '$79'} &rarr;</a>
                <a href={`/${slug}/`} className="cpr-hero-cta-outline">Explore {state.name} Pages</a>
                <a href="/what-we-treat/" className="cpr-hero-cta-outline">View All Adult Conditions</a>
              </div>

              <p className="cpr-hero-reviewed">
                Last reviewed on <time dateTime={today}>{todayDisplay}</time> by{' '}
                <a className="cpr-hero-author-link" href="/about/" aria-label="About Parth Bhavsar, MD">
                  Parth Bhavsar, MD
                </a>
              </p>
              {/* FL: Clause A1 (credential disclosure) + A3 (verify-link — placement 1 of 3).
                  Required by Fla. Stat. § 456.47(4)(c). Approved 2026-06-07. */}
              {state.abbr === 'FL' && <FlCredentialBlock />}
              {state.abbr === 'TX' && <TxComplaintNoticeLink />}
              <p className="cpr-hero-icd">
                <strong>ICD-10 commonly used:</strong> {condition.hero.icd10Display}
              </p>
            </div>

            <div className="cpr-hero-hcard">
              <h2>{condition.hero.sideCard.h2}</h2>
              <div className="price">{condition.pricing && condition.pricing.visitPrice ? condition.pricing.visitPrice : '$79'}</div>
              <p className="pl">flat self-pay &middot; insurance not required</p>
              <ul>
                {condition.hero.sideCard.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
              <a href="/book-online/" className="cpr-hero-hcard-cta">Book a Visit &rarr;</a>
              <p className="cpr-hero-hcard-note">{condition.hero.sideCard.note}</p>
            </div>
          </div>
        </section>
      </div>

      {/* 2) Eligibility Checklist */}
      {/* State opener. 2026-10-27: moved from above the breadcrumb to below the hero so
          the H1 is the first thing on screen (on a phone the opener used to fill the whole
          first viewport). conditionPageOpener is a short, condition-page version; the full
          openingParagraph stays on the state hub. */}
      {stateOpener && (
        <div className="tdmd-state-opener" data-speakable="true" style={{
          background: '#FAFCFD', borderLeft: '4px solid #006B73',
          padding: '1rem 1.25rem', margin: '0', lineHeight: 1.65
        }}>
          <div className="tdmd-container">
            <p style={{ margin: 0, color: '#0A2438', fontSize: '0.98rem' }}>{stateOpener}</p>
          </div>
        </div>
      )}
      {selfPayOnlyState && (
        <style dangerouslySetInnerHTML={{ __html: `.tdmd-mobile-sticky-bar .tdmd-sticky-bar-text span{font-size:0;}.tdmd-mobile-sticky-bar .tdmd-sticky-bar-text span::after{content:"Self-pay only in ${state.name}";font-size:0.82rem;}` }} />
      )}

      {/* Current-season data block (NY flu, Dec 2026). Renders only when the state
          template's conditionOverrides entry has currentSeason. */}
      <StateCurrentSeason override={stateConditionOverride} pid={pid} />

      <section className="tdmd-section" id={`${pid}-eligibility-checklist`}>
        <div className="tdmd-container">
          <h2>{condition.eligibility.sectionTitle}</h2>
          <p><strong>{condition.eligibility.introText}</strong></p>

          <div className="tdmd-grid tdmd-grid-2">
            <div className="tdmd-card tdmd-card-good">
              <h3>✓ You Are Eligible If</h3>
              <ul className="tdmd-checklist tdmd-checklist--good">
                {condition.eligibility.eligible.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tdmd-card tdmd-card-alert">
              <h3>✗ You Are Not Eligible If</h3>
              <ul className="tdmd-checklist tdmd-checklist--alert">
                {condition.eligibility.notEligible.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="tdmd-card-disclaimer">
                <strong>{condition.eligibility.notEligibleDisclaimer}</strong>
              </p>
            </div>
          </div>
          <StateSectionNote override={stateConditionOverride} sectionKey="eligibility-checklist" stateName={state.name} />
        </div>
      </section>

      {/* 3) How It Works */}
      <section className="tdmd-section" id={`${pid}-how-it-works`} itemScope itemType="https://schema.org/HowTo">
        <div className="tdmd-container">
          <h2 itemProp="name">{condition.howItWorks.sectionTitle}</h2>

          <div className="tdmd-decision-flow">
            {condition.howItWorks.steps.map((step, i) => (
              <div key={i} className={`tdmd-decision-step tdmd-decision-step-${step.type}`}>
                <div className="tdmd-decision-number">{i + 1}</div>
                <div className="tdmd-decision-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {step.showCta && (
                    <div className="tdmd-decision-cta">
                      <a href="/book-online/" className="tdmd-btn tdmd-btn-primary">Book a Visit</a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <StateSectionNote override={stateConditionOverride} sectionKey="how-it-works" stateName={state.name} />
        </div>
      </section>

      {/* 4) State Telehealth Regulations */}
      <section className="tdmd-section" id={`${pid}-telehealth-regulations`}>
        <div className="tdmd-container">
          <h2>{condition.telehealthRegulations.sectionTitle}</h2>
          {condition.telehealthRegulations.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* 5) Comparison Table */}
      <section className="tdmd-section" id={`${pid}-comparison`}>
        <div className="tdmd-container">
          <h2>{condition.comparisonTable.sectionTitle}</h2>
          <p>{condition.comparisonTable.intro}</p>

          <div className="tdmd-table-wrap">
            <table className="tdmd-table">
              <thead>
                <tr>
                  <th>Care option</th>
                  <th>Typical cost</th>
                  <th>Wait time</th>
                  <th>Provider type</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                {condition.comparisonTable.rows.map((row, i) => (
                  <tr key={i}>
                    <td>{row.highlight ? <strong>{row.option}</strong> : row.option}</td>
                    <td>{row.highlight ? <strong>{row.cost}</strong> : row.cost}</td>
                    <td>{row.wait}</td>
                    <td>{row.provider}</td>
                    <td>{row.highlight ? row.bestFor : (row.bestFor.includes('Severe') || row.bestFor.includes('severe') ? <strong>{row.bestFor}</strong> : row.bestFor)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="tdmd-comparison-note">
            <strong>Bottom line:</strong> {condition.comparisonTable.bottomLine}
          </p>
        </div>
      </section>

      {/* 6) Decision Guide */}
      <section className="tdmd-section" id={`${pid}-decision-guide`}>
        <div className="tdmd-container">
          <h2>{condition.decisionGuide.sectionTitle}</h2>

          <div className="tdmd-decision-flow">
            {condition.decisionGuide.steps.map((step, i) => (
              <div key={i} className={`tdmd-decision-step tdmd-decision-step-${step.type}`}>
                <div className="tdmd-decision-number">{i + 1}</div>
                <div className="tdmd-decision-content">
                  <h3>{step.title}</h3>
                  {step.items && step.items.length > 0 && (
                    <ul>
                      {step.items.map((item, j) => (
                        <li key={j}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {step.description && <p>{step.description}</p>}
                  {step.yesAction && (
                    <p className="tdmd-decision-action"><strong>{step.yesAction}</strong></p>
                  )}
                  {step.noAction && (
                    <p className="tdmd-decision-action"><strong>{step.noAction}</strong></p>
                  )}
                  {step.showCta && (
                    <div className="tdmd-decision-cta">
                      <a href="/book-online/" className="tdmd-btn tdmd-btn-primary">Book a Visit</a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7) Cost Breakdown */}
      <section className="tdmd-section tdmd-section-highlight" id={`${pid}-cost`}>
        <div className="tdmd-container">
          <h2>{condition.pricing.sectionTitle}</h2>
          <p>{condition.pricing.subtitle}</p>

          <div className="tdmd-price-grid">
            <div className="tdmd-price-card" aria-label="TeleDirectMD pricing">
              <h3>TeleDirectMD Video Visit</h3>
              <p className="tdmd-price-big">{condition.pricing.visitPrice}</p>
              <p className="tdmd-price-sub">{condition.pricing.priceSubtext}</p>
              <ul className="tdmd-price-includes">
                {condition.pricing.includes.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tdmd-price-chart" role="group" aria-label={hasPriceComparison ? "Typical cost comparison chart" : "Cost notes"}>
              {hasPriceComparison && (
                <>
                  <h3>Typical Cost Comparison</h3>
                  <p className="tdmd-price-caption">Common ranges people see before insurance. Actual costs vary.</p>
                  {condition.pricing.comparisonBars.map((bar, i) => (
                <div key={i} className="tdmd-bar-row" role="list">
                  <div className="tdmd-bar-label" role="listitem">
                    <span className="tdmd-bar-name">{bar.name}</span>
                    <span className="tdmd-bar-value">{bar.value}</span>
                  </div>
                  <div className="tdmd-bar-track" aria-hidden="true">
                    <div
                      className={`tdmd-bar-fill${bar.isTdmd ? ' tdmd-bar-fill-tdmd' : ''}`}
                      style={{ '--w': bar.width }}
                    />
                  </div>
                </div>
              ))}
                </>
              )}

              <p className="tdmd-price-footnote">{condition.pricing.footnote}</p>
            </div>
          </div>

          <p className="tdmd-cost-note">{condition.pricing.noHiddenFees}</p>
        </div>
      </section>

      {/* 8) What Is Condition */}
      <section className="tdmd-section" id={`${pid}-what-is`}>
        <div className="tdmd-container">
          <h2>{condition.whatIsCondition.sectionTitle}</h2>
          {condition.whatIsCondition.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <StateSectionNote override={stateConditionOverride} sectionKey="what-is" stateName={state.name} />
        </div>
      </section>

      {/* 9) Causes and Risk Factors */}
      <section className="tdmd-section" id={`${pid}-causes-risk-factors`}>
        <div className="tdmd-container">
          <h2>{condition.causesAndRiskFactors.sectionTitle}</h2>
          <p>{condition.causesAndRiskFactors.intro}</p>
          <ul>
            {condition.causesAndRiskFactors.items.map((item, i) => (
              <li key={i}><strong>{item.label}</strong> {item.text}</li>
            ))}
          </ul>
          <p>{condition.causesAndRiskFactors.closing}</p>
          <StateSectionNote override={stateConditionOverride} sectionKey="causes-risk-factors" stateName={state.name} />
        </div>
      </section>

      {/* 10) Symptoms and Red Flags Table */}
      <section className="tdmd-section" id={`${pid}-symptoms-redflags`}>
        <div className="tdmd-container">
          <h2>{condition.symptomsAndRedFlags.sectionTitle}</h2>
          <p>{condition.symptomsAndRedFlags.intro}</p>

          <div className="tdmd-table-wrap">
            <table className="tdmd-table">
              <thead>
                <tr>
                  {condition.symptomsAndRedFlags.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {condition.symptomsAndRedFlags.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <StateSectionNote override={stateConditionOverride} sectionKey="symptoms-redflags" stateName={state.name} />
        </div>
      </section>

      {/* 11) Differential Diagnosis */}
      <section className="tdmd-section" id={`${pid}-differential`}>
        <div className="tdmd-container">
          <h2>{condition.differentialDiagnosis.sectionTitle}</h2>
          <p>{condition.differentialDiagnosis.intro}</p>

          <div className="tdmd-grid tdmd-grid-2">
            <div className="tdmd-card">
              <h3>{condition.differentialDiagnosis.telehealthAppropriate.title}</h3>
              <ul>
                {condition.differentialDiagnosis.telehealthAppropriate.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tdmd-card">
              <h3>{condition.differentialDiagnosis.requiresInPerson.title}</h3>
              <ul>
                {condition.differentialDiagnosis.requiresInPerson.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="tdmd-grid tdmd-grid-2 tdmd-compare-cards">
            {condition.differentialDiagnosis.compareCards.map((card, i) => (
              <div key={i} className="tdmd-card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>

          <p>{condition.differentialDiagnosis.closing}</p>
          <StateSectionNote override={stateConditionOverride} sectionKey="differential" stateName={state.name} />
        </div>
      </section>

      {/* 12) Telehealth Eligibility */}
      <section className="tdmd-section" id={`${pid}-telehealth-eligibility`}>
        <div className="tdmd-container">
          <h2>{condition.telehealthEligibility.sectionTitle}</h2>

          <div className="tdmd-grid tdmd-grid-2">
            <div className="tdmd-card tdmd-card-good">
              <h3>{condition.telehealthEligibility.appropriate.title}</h3>
              <ul className="tdmd-checklist tdmd-checklist--good">
                {condition.telehealthEligibility.appropriate.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="tdmd-card tdmd-card-alert">
              <h3>{condition.telehealthEligibility.redFlags.title}</h3>
              <ul className="tdmd-checklist tdmd-checklist--alert">
                {condition.telehealthEligibility.redFlags.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="tdmd-card-disclaimer">
                {condition.telehealthEligibility.redFlags.disclaimer}
              </p>
            </div>
          </div>
          <StateSectionNote override={stateConditionOverride} sectionKey="telehealth-eligibility" stateName={state.name} />
        </div>
      </section>

      {/* 13) Treatment Options */}
      <section className="tdmd-section" id={`${pid}-treatment-options`}>
        <div className="tdmd-container">
          <h2>{condition.treatmentOptions.sectionTitle}</h2>
          <p>{condition.treatmentOptions.intro}</p>

          {condition.treatmentOptions.sections.map((sec, i) => (
            <div key={i}>
              <h3>{sec.title}</h3>
              <p>{sec.text}</p>
            </div>
          ))}

          <h3>What TeleDirectMD Does Not Manage</h3>
          <ul>
            {condition.treatmentOptions.doesNotManage.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <StateSectionNote override={stateConditionOverride} sectionKey="treatment-options" stateName={state.name} />
        </div>
      </section>

      {/* 14) Medication Table */}
      <section className="tdmd-section" id={`${pid}-medications`}>
        <div className="tdmd-container">
          <h2>{condition.medications.sectionTitle}</h2>
          <p>{condition.medications.intro}</p>

          <div className="tdmd-table-wrap">
            <table className="tdmd-table">
              <thead>
                <tr>
                  {condition.medications.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {condition.medications.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="tdmd-med-note">
            <strong>Important:</strong> {condition.medications.note}
          </p>
          {condition.medications.fdaNotes && condition.medications.fdaNotes.length > 0 && (
            <div className="tdmd-med-footnotes" data-fda-notes="true">
              <p className="tdmd-med-footnotes-lead"><strong>FDA labeling notes.</strong> It is legal and common for physicians to prescribe an FDA-approved medication for a use that is not in its approved labeling (off-label) when the evidence and the physician's judgment support it. The notes below say where that applies on this page.</p>
              <ol>
                {condition.medications.fdaNotes.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ol>
            </div>
          )}
          {condition.medications.notPrescribed && condition.medications.notPrescribed.length > 0 && (
            <div className="tdmd-med-not-prescribed" data-not-prescribed="true">
              <p><strong>Not prescribed by TeleDirectMD for this condition:</strong></p>
              <ul>
                {condition.medications.notPrescribed.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          <StateSectionNote override={stateConditionOverride} sectionKey="medications" stateName={state.name} />
        </div>
      </section>

      {/* 15) Home Care / Recovery / Prevention */}
      <section className="tdmd-section" id={`${pid}-home-care`}>
        <div className="tdmd-container">
          <h2>{condition.homeCare.sectionTitle}</h2>

          <h3>{condition.homeCare.whatToDoNow.title}</h3>
          <ul>
            {condition.homeCare.whatToDoNow.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>{condition.homeCare.whatToWatch.title}</h3>
          <ul>
            {condition.homeCare.whatToWatch.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>{condition.homeCare.followUp.title}</h3>
          <ul>
            {condition.homeCare.followUp.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <StateSectionNote override={stateConditionOverride} sectionKey="home-care" stateName={state.name} />
        </div>
      </section>

      {/* 16) When NOT to Use TeleDirectMD */}
      <section className="tdmd-section" id={`${pid}-when-not`}>
        <div className="tdmd-container">
          <h2>{condition.whenNotToUse.sectionTitle}</h2>
          <p>{condition.whenNotToUse.intro}</p>

          <h3>{condition.whenNotToUse.shouldNotUse.title}</h3>
          <ul>
            {condition.whenNotToUse.shouldNotUse.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h3>{condition.whenNotToUse.alternatives.title}</h3>
          <ul>
            {condition.whenNotToUse.alternatives.items.map((item, i) => (
              <li key={i}><strong>{item.label}</strong> {item.text}</li>
            ))}
          </ul>
          <StateSectionNote override={stateConditionOverride} sectionKey="when-not" stateName={state.name} />
        </div>
      </section>

      {/* INJECT 9: State condition × state intersection paragraph (just before FAQ) */}
      {stateConditionOverride && stateConditionOverride.stateConditionParagraph && (
        <section className="tdmd-section tdmd-state-condition" id={`${pid}-state-condition`}>
          <div className="tdmd-container">
            <h2>{condition.conditionName} in {state.name}</h2>
            <p>{stateConditionOverride.stateConditionParagraph}</p>
            {getRelatedLinks(stateConditionOverride).length > 0 && (
              <ul className="tdmd-state-related-links">
                {getRelatedLinks(stateConditionOverride).map((l) => (
                  <li key={l.href}><a href={l.href}>{l.label}</a>{l.description ? `: ${l.description}` : ''}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* INJECT 10: "Practicing in {State}" bounded block (compliance + cities + epi) */}
      {stateTpl && (
        <section className="tdmd-section tdmd-practicing-in-state" id={`${pid}-practicing-in-${slug}`}>
          <div className="tdmd-container">
            <h2>Practicing in {state.name}</h2>
            {stateTpl.stateCompliance && stateTpl.stateCompliance.credentialBlock && (
              <p>{stateTpl.stateCompliance.credentialBlock}</p>
            )}
            {stateTpl.stateCities && stateTpl.stateCities.metroAndRural && (
              <p>{stateTpl.stateCities.metroAndRural}</p>
            )}
            {/* generalOnHubOnly: the state-wide season paragraph (flu, ticks, doxy-PEP for NY)
                reads as off-topic on an unrelated condition page; each condition page
                carries its own state paragraph instead (INJECT 9). */}
            {stateTpl.stateEpidemiology && stateTpl.stateEpidemiology.general && !stateTpl.stateEpidemiology.generalOnHubOnly && (
              <p>{stateTpl.stateEpidemiology.general}</p>
            )}
            {stateTpl.stateInsurance && stateTpl.stateInsurance.selfPayDisclosure && (
              <p>{stateTpl.stateInsurance.selfPayDisclosure}</p>
            )}
          </div>
        </section>
      )}

      {/* 17) FAQ Accordion */}
      <section className="tdmd-section tdmd-faq" id={`${pid}-faq`}>
        <div className="tdmd-container">
          <FaqAccordion
            sectionTitle={condition.faq.sectionTitle}
            items={faqItemsForPage.map((item, i) => ({
              question: item.question,
              answer: item.answer,
              id: `${pid}-faq-${i}`,
            }))}
          />

          <div className="tdmd-bottom-cta" role="region" aria-label="Book a visit call to action">
            <div className="tdmd-bottom-cta-copy">
              <h3>{condition.faq.bottomCta.title}</h3>
              <p>{condition.faq.bottomCta.text}</p>
            </div>
            <div className="tdmd-bottom-cta-actions">
              <a href="/book-online/" className="tdmd-btn tdmd-btn-primary">Book a Visit</a>
              <a href="/what-we-treat/" className="tdmd-btn tdmd-btn-outline">View All Adult Conditions</a>
            </div>
          </div>

          {/* Cross-links */}
          <div className="tdmd-inline-links" style={{ marginTop: '2rem' }}>
            <h3>More {state.name} Resources</h3>
            <p className="tdmd-link-cloud">
              <a href={`/${slug}/`}>All Conditions in {state.name}</a>
              <a href="/insurance/">Insurance & Pricing</a>
              <a href="/faq/">FAQs</a>
              <a href="/states-we-serve/">All States We Serve</a>
            </p>
          </div>
        </div>
      </section>

      {/* 18) References */}
      <section className="tdmd-section" id={`${pid}-references`}>
        <div className="tdmd-container">
          <h2>References</h2>
          <ul className="tdmd-ref-list">
            {condition.references.map((ref, i) => (
              <li key={i}>
                <a href={ref.url} rel="nofollow noopener" target="_blank">{ref.text}</a>
              </li>
            ))}
          </ul>
          {getStateSources(stateTpl, conditionSlug).length > 0 && (
            <>
              <h3>{state.name} sources</h3>
              <ul className="tdmd-ref-list tdmd-state-sources">
                {getStateSources(stateTpl, conditionSlug).map((c) => (
                  <li key={c.url}>
                    <a href={c.url} rel="nofollow noopener" target="_blank">{c.label}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      {/* 19) Disclaimer */}
      <section className="tdmd-section tdmd-footnote" id={`${pid}-disclaimer`}>
        <div className="tdmd-container">
          <h2>{condition.disclaimer.sectionTitle}</h2>
          {condition.disclaimer.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* 20) Related Conditions Grid */}
      <section className="tdmd-section" id={`${pid}-related-conditions`}>
        <div className="tdmd-container">
          <h2>Related Adult Conditions We Treat in {state.name}</h2>
          <p>These pages can help when symptoms overlap or when you want to explore other {state.name} telehealth care options from TeleDirectMD.</p>

          <div className="tdmd-related-grid" role="list">
            {condition.relatedConditions
              .map((rc) => ({ ...rc, href: stateConditionHref(slug, rc.slug) }))
              .filter((rc) => rc.href)
              .map((rc, i) => (
              <a
                key={i}
                className="tdmd-related-card"
                role="listitem"
                href={rc.href}
                aria-label={`${rc.title} treatment in ${state.name}`}
              >
                <span className="tdmd-related-title">{rc.title}</span>
                <span className="tdmd-related-desc">{rc.description}</span>
              </a>
            ))}
          </div>

          <div className="tdmd-inline-links">
            <h3>More {state.name} TeleDirectMD Pages</h3>
            <p className="tdmd-link-cloud">
              {condition.inlineLinks
                .map((link) => ({ ...link, href: stateConditionHref(slug, link.slug) }))
                .filter((link) => link.href)
                .map((link, i) => (
                <a key={i} href={link.href}>{link.label}</a>
              ))}
            </p>
          </div>

          <div className="tdmd-city-block">
            <h3>{condition.cityBlock.title}</h3>
            <p>{condition.cityBlock.text}</p>
          </div>

          <div className="tdmd-related-cta">
            <a href="/what-we-treat/" className="tdmd-btn tdmd-btn-outline">Explore All Adult Conditions</a>
          </div>
        </div>
      </section>

      {/* 20a) Inline payer sections — hybrid consolidation pattern (2026-05-28).
            Renders only for states with active or pending TDMD payer contracts (insuranceByState entries).
            Cash-pay states (e.g. VT) skip this entirely. */}
      {renderInlineInsurance && (activeInsurers.length > 0 || pendingInsurers.length > 0) && (
        <section className="tdmd-section" id={`${pid}-insurance-inline`}>
          <div className="tdmd-container" data-speakable="true">
            <h2>Insurance Coverage for {condition.conditionName} in {state.name}</h2>
            <p>TeleDirectMD bills the following commercial insurers in-network in {state.name}. If you are covered, your standard plan copay applies in place of the $79 self-pay fee. We verify benefits before your appointment, and prescription costs at your pharmacy are billed separately under your pharmacy benefit.</p>

            {activeInsurers.map((payer) => {
              const headerName = payer.displayName || payer.name;
              // Strip trailing ' Treatment' for natural copy — 'UTI Treatment' → 'UTI'
              // (header already says 'coverage for X in Texas', the word 'treatment' is implied)
              const condShort = condition.conditionName.replace(/\s+Treatment$/i, '');
              return (
                <div key={payer.anchor || payer.name} style={{ marginTop: '2rem' }}>
                  <h3 id={payer.anchor || ''}>{headerName} coverage for {condShort.toLowerCase()} treatment in {state.name}</h3>
                  <p>TeleDirectMD accepts {headerName} in {state.name} for {condShort.toLowerCase()} visits. Your specific coverage, copay, and any prior authorization requirements depend on your individual plan; we verify benefits before your visit. Prescription medications, if appropriate, are paid separately at your pharmacy.</p>
                  {payer.plans && (
                    <p style={{ fontSize: '0.9rem', color: 'var(--tdmd-text-muted, #525252)' }}>
                      <strong>Plans accepted:</strong> {payer.plans}
                    </p>
                  )}
                  {payer.effectiveDate && (
                    <p style={{ fontSize: '0.85rem', color: 'var(--tdmd-text-muted, #525252)' }}>
                      <em>Coverage confirmed for {state.name} as of {new Date(payer.effectiveDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}. Source: TeleDirectMD payor enrollment records.</em>
                    </p>
                  )}
                </div>
              );
            })}

            {pendingInsurers.length > 0 && (
              <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--tdmd-bg-soft)', borderLeft: '3px solid var(--tdmd-teal, #14B8A6)', borderRadius: '0.25rem' }}>
                <h3 style={{ marginTop: 0 }}>Expanding payer relationships in {state.name}</h3>
                <p style={{ marginBottom: 0 }}>
                  TeleDirectMD is actively expanding payer relationships in {state.name}. We are currently in network with the insurers listed above; {pendingInsurers.map((p) => p.displayName || p.name).join(' and ')} {pendingInsurers.length === 1 ? 'is' : 'are'} pending. For up-to-date coverage information, contact our intake team before booking, or use the $79 self-pay option which is HSA/FSA eligible.
                </p>
              </div>
            )}

            <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--tdmd-text-muted, #525252)' }}>
              Specific copay amounts and any prior authorization requirements vary by plan. Confirm with your insurer's member services or our intake team before booking. $79 cash-pay covers the video visit with the physician. Prescription medications, if appropriate, are paid separately at your pharmacy. No subscription fees.
            </p>
          </div>
        </section>
      )}

      {/* 20b) Insurance Cross-links — internal linking for AI visibility */}
      {insuranceLinks.length > 0 && (
        <section className="tdmd-section" id={`${pid}-insurance-coverage`}>
          <div className="tdmd-container" data-speakable="true">
            <h2>Insurance Accepted for {condition.conditionName} in {state.name}</h2>
            <p>TeleDirectMD is in-network with the following insurers for {condition.conditionName.toLowerCase()} telemedicine visits in {state.name}. Your standard copay applies in place of the $79 self-pay fee.</p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginTop: '1rem' }}>
              {insuranceLinks.map((link) => (
                <li key={link.insurerSlug} style={{ border: '1px solid var(--tdmd-border, #E5E7EB)', borderRadius: '0.5rem', padding: '1rem' }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{link.insurerName} in {state.name}</strong>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                    {link.tripleMatrixUrl && (
                      <a href={link.tripleMatrixUrl} style={{ color: 'var(--tdmd-teal, #14B8A6)', fontWeight: 600, textDecoration: 'none' }}>
                        {condition.conditionName} covered by {link.insurerName} →
                      </a>
                    )}
                    <a href={link.insurerStateUrl} style={{ color: 'var(--tdmd-teal, #14B8A6)', textDecoration: 'none' }}>
                      {link.insurerStatePage ? `All ${link.insurerName} coverage in ${state.name}` : `${link.insurerName} coverage and participating states`}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
              Don't see your plan? <a href="/insurance/" style={{ color: 'var(--tdmd-teal, #14B8A6)', fontWeight: 600 }}>View all insurance options</a> or book a $79 self-pay visit.
            </p>
          </div>
        </section>
      )}

      {/* 21) Same Condition in Other States */}
      <section className="tdmd-section tdmd-section-highlight" id={`${pid}-other-states`}>
        <div className="tdmd-container">
          <h2>Get {condition.conditionName} Treatment in Other States</h2>
          <p>TeleDirectMD treats {condition.conditionName.toLowerCase()} via telehealth in 40+ states + D.C. If you are traveling, relocating, or helping a family member in another state, choose that state below.</p>
          <p>The <a href={`/${conditionSlug}/`}>{condition.conditionName} guide for all states</a> covers what applies everywhere and lists every state; this page covers {state.name}.</p>
          <StatePicker
            id={`${pid}-state-picker`}
            conditionName={condition.conditionName}
            options={otherStates.map((s) => ({ name: s.name, href: s.href }))}
          />
          <PausedStatesNote />
        </div>
      </section>

      {/* 21b) As Featured In — press trust signal above cost/compare blocks */}
      <PressStrip variant="full" />

      {/* 22) What does this cost? — links to /cost/ pages from PR 4 */}
      <WhatDoesThisCostBlock conditionSlug={conditionSlug} conditionName={condition.conditionName} stateName={state.name} />

      {/* 23) Compare TeleDirectMD — links to /compare/ pages from PR 5 */}
      <CompareTeleDirectMDLinkRow conditionSlug={conditionSlug} />

      {/* 24) Common symptoms — back-links to /symptoms/* pages */}
      <CommonSymptomsBlock conditionSlug={conditionSlug} conditionName={condition.conditionName} />

      {/* 25) FL footer compliance block — Clauses A2 (no-in-person-care), A4 (standard-of-care — SOFTER variant),
            A3 (verify-link — placement 2 of 3). Approved 2026-06-07. */}
      {state.abbr === 'FL' && <FlFooterCompliance idSuffix={`${pid}-fl-compliance`} />}
    </>
  );
}
