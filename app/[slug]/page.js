import { getStates, getStateBySlug, getPausedNoticeStates, getConditionCategories, getConditionSlugs, getCondition, resolveConditionNational } from '../../lib/get-data';
import { generateNationalJsonLd } from '../../lib/json-ld-national';
import StateLandingPage from './StateLandingPage';
import NationalConditionPage from './NationalConditionPage';
import PausedStatePage from './PausedStatePage';
import PrescribingPolicyScope from '../components/PrescribingPolicy';
import { NOINDEX_HELD_STATES } from '../../lib/held-states';

export async function generateStaticParams() {
  const states = getStates();
  const conditionSlugs = getConditionSlugs();
  const stateParams = states.map((s) => ({ slug: s.slug }));
  const conditionParams = conditionSlugs.map((s) => ({ slug: s }));
  const pausedParams = getPausedNoticeStates().map((s) => ({ slug: s.slug }));
  return [...stateParams, ...pausedParams, ...conditionParams];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const baseUrl = 'https://teledirectmd.com';

  /* Check if this is a state slug */
  const state = getStateBySlug(slug);
  if (state) {
    const title = `Online Doctor in ${state.name}, $79 MD Video Visit | TeleDirectMD`;
    const description = `See an MD-only doctor online in ${state.name}. TeleDirectMD offers same-day video visits for urgent care, chronic medication refills, skin conditions, and more for a flat $79, with no insurance required.`;
    const pageUrl = `${baseUrl}/${slug}`;
    return {
      title,
      description,
      robots: NOINDEX_HELD_STATES.has(slug)
        ? { index: false, follow: true }
        : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
      authors: [{ name: 'Parth Bhavsar, MD' }],
      openGraph: { type: 'website', siteName: 'TeleDirectMD', locale: 'en_US', title, description, url: pageUrl, images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: `TeleDirectMD telehealth in ${state.name}` }] },
      twitter: { card: 'summary_large_image', title, description, images: [`${baseUrl}/images/tdmd-og-navy.png`] },
      alternates: { canonical: pageUrl },
    };
  }

  /* A paused state keeps a short notice page at its usual address */
  const paused = getPausedNoticeStates().find((s) => s.slug === slug);
  if (paused) {
    const title = `${paused.name} Video Visits Are Temporarily Paused | TeleDirectMD`;
    const description = `TeleDirectMD video visits for patients located in ${paused.name} are temporarily paused. How to reach us, request your records, and find care in the meantime.`;
    const pageUrl = `${baseUrl}/${slug}`;
    return {
      title,
      description,
      robots: { index: true, follow: true },
      authors: [{ name: 'Parth Bhavsar, MD' }],
      openGraph: { type: 'website', siteName: 'TeleDirectMD', locale: 'en_US', title, description, url: pageUrl, images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: 'TeleDirectMD' }] },
      twitter: { card: 'summary_large_image', title, description, images: [`${baseUrl}/images/tdmd-og-navy.png`] },
      alternates: { canonical: pageUrl },
    };
  }

  /* Otherwise it's a national condition slug */
  const rawCondition = getCondition(slug);
  const condition = resolveConditionNational(rawCondition);
  const pageUrl = `${baseUrl}/${slug}`;
  const nationalTitle = condition.pageTitle;
  const nationalDesc = condition.metaDescription;

  return {
    title: nationalTitle,
    description: nationalDesc,
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    authors: [{ name: 'Parth Bhavsar, MD' }],
    openGraph: { type: 'website', siteName: 'TeleDirectMD', locale: 'en_US', title: nationalTitle, description: nationalDesc, url: pageUrl, images: [{ url: `${baseUrl}/images/tdmd-og-navy.png`, alt: `${condition.conditionName} treatment by TeleDirectMD` }] },
    twitter: { card: 'summary_large_image', title: nationalTitle, description: nationalDesc, images: [`${baseUrl}/images/tdmd-og-navy.png`] },
    alternates: { canonical: pageUrl },
  };
}

export default async function UnifiedSlugPage({ params }) {
  const { slug } = await params;

  /* If it's a state slug, render the state landing page */
  const state = getStateBySlug(slug);
  if (state) {
    return <PrescribingPolicyScope><StateLandingPage stateSlug={slug} /></PrescribingPolicyScope>;
  }

  const paused = getPausedNoticeStates().find((s) => s.slug === slug);
  if (paused) return <PausedStatePage state={paused} />;

  /* Otherwise, render the national condition page */
  return <PrescribingPolicyScope conditionSlug={slug}><NationalConditionPage conditionSlug={slug} /></PrescribingPolicyScope>;
}
