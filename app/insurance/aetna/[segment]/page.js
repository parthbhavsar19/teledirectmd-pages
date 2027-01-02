import { STATE_NAMES, INSURANCE_CONDITIONS, INSURERS } from '../../../../data/insurance/insuranceConfig';
import { AETNA_CA_CONDITION_DETAILS } from '../../../../data/insurance/aetna-ca-conditions';
import { isRetiredInsuranceUrl } from '../../../../data/insurance/retired-urls';
import AetnaStateClient from '../components/AetnaStateClient';
import InsuranceConditionClient from '../../components/InsuranceConditionClient';

const insurer = INSURERS.aetna;

// All valid aetna state slugs — keep in sync with INSURERS.aetna.states in data/insurance/insuranceConfig.js
const STATE_SLUGS = {
  arizona:"AZ", california:"CA", florida:"FL", georgia:"GA", 
  louisiana:"LA", michigan:"MI", minnesota:"MN", "north-carolina":"NC",
  ohio:"OH", pennsylvania:"PA", tennessee:"TN", washington:"WA"
};
const CONDITION_SLUGS = Object.keys(INSURANCE_CONDITIONS);

// California has extra condition pages no other state has. They are in the sitemap,
// so the state page has to link to them.
const CA_EXTRA_CONDITIONS = Object.values(AETNA_CA_CONDITION_DETAILS)
  .filter((c) => !INSURANCE_CONDITIONS[c.slug] && !isRetiredInsuranceUrl(`/insurance/aetna/california/${c.slug}/`))
  .map(({ slug, displayName, icd10 }) => ({ slug, displayName, icd10 }));

export async function generateStaticParams() {
  const stateParams = Object.keys(STATE_SLUGS).map(s => ({ segment: s }));
  const conditionParams = CONDITION_SLUGS.map(c => ({ segment: c }));
  return [...stateParams, ...conditionParams];
}

export async function generateMetadata({ params }) {
  const { segment } = await params;
  if (STATE_SLUGS[segment]) {
    const stateName = STATE_NAMES[STATE_SLUGS[segment]];
    return {
      title: `Online Doctor That Accepts Aetna in ${stateName} | TeleDirectMD`,
      description: `TeleDirectMD is in-network with Aetna in ${stateName}. Board-certified physician. Same-day video visits for UTI (women only), sinus infection, asthma refills & more. Your Aetna copay applies.`,
      alternates: { canonical: `https://teledirectmd.com/insurance/aetna/${segment}` },
      openGraph: { images: ['https://teledirectmd.com/images/tdmd-og-navy.png'], title: `Online Doctor That Accepts Aetna in ${stateName} | TeleDirectMD`, url: `https://teledirectmd.com/insurance/aetna/${segment}`, siteName:'TeleDirectMD', type:'website' },
    };
  }
  const cond = INSURANCE_CONDITIONS[segment];
  if (cond) {
    return {
      title: `Does Aetna Cover ${cond.displayName} Telemedicine? | TeleDirectMD`,
      description: `Yes — Aetna commercial plans cover ${cond.name} telehealth visits. TeleDirectMD is in-network with Aetna in 12 states. Board-certified physician. Same-day video visits.`,
      alternates: { canonical: `https://teledirectmd.com/insurance/aetna/${segment}` },
      openGraph: { images: ['https://teledirectmd.com/images/tdmd-og-navy.png'], title: `Does Aetna Cover ${cond.displayName} Telemedicine? | TeleDirectMD`, url: `https://teledirectmd.com/insurance/aetna/${segment}`, siteName:'TeleDirectMD', type:'website' },
    };
  }
  return {};
}

export default async function AetnaSegmentPage({ params }) {
  const { segment } = await params;
  if (STATE_SLUGS[segment]) {
    return <AetnaStateClient stateSlug={segment} extraConditions={segment === 'california' ? CA_EXTRA_CONDITIONS : []} />;
  }
  if (INSURANCE_CONDITIONS[segment]) {
    return <InsuranceConditionClient insurerSlug="aetna" conditionSlug={segment} />;
  }
  return null;
}
