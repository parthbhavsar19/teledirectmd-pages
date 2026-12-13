import { getStateSources, dropPayerFaqsForSelfPayState, conditionPageDate } from './state-template';
import { contentDate } from '../lib/content-dates';
import { getAggregateRating, getReviewBlock } from './review-schema';

import { getActiveInsurers, getPendingInsurers } from './insurance-data';

// 2026-06-10: third arg `stateTpl` is optional. When provided (state has a
// per-state JSON template populated), its stateFaqs are merged into the FAQPage
// schema and a per-state Physician credential is appended to @graph. When null
// or undefined, output is unchanged from prior behavior — safe fallback.
export function generateJsonLd(condition, state, stateTpl) {
  const baseUrl = 'https://teledirectmd.com';
  const pageUrl = `${baseUrl}/${state.slug}/${condition.conditionSlug}`;
  const stateUrl = `${baseUrl}/${state.slug}`;
  const today = conditionPageDate(stateTpl, condition.conditionSlug);
  const jld = condition.jsonLd;
  const refs = condition.references || [];

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      "url": baseUrl,
      "name": "TeleDirectMD",
      "publisher": { "@id": `${baseUrl}/#organization` },
      "inLanguage": "en-US",
      "potentialAction": [
        {
          "@type": "ReserveAction",
          "name": "Book a TeleDirectMD video visit",
          "target": `${baseUrl}/book-online/`
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${baseUrl}/` },
        { "@type": "ListItem", "position": 2, "name": "What We Treat", "item": `${baseUrl}/what-we-treat` },
        { "@type": "ListItem", "position": 3, "name": state.name, "item": stateUrl },
        { "@type": "ListItem", "position": 4, "name": condition.conditionName, "item": pageUrl }
      ]
    },
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      "name": "TeleDirectMD",
      "url": baseUrl,
      "telephone": "+1-678-956-1855",
      "email": "contact@teledirectmd.com",
      "logo": `${baseUrl}/assets/brand/teledirectmd-logo.png`,
      "description": "TeleDirectMD is an MD-only virtual urgent care service offering secure video visits for adults across multiple states, using evidence-based evaluation and safety-first triage. Insurance is not required but is accepted in select states. TeleDirectMD does not prescribe controlled substances.",
      "areaServed": "United States",
      "medicalSpecialty": ["Primary Care", "Family Medicine", "Telemedicine"],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+1-678-956-1855",
          "contactType": "customer service",
          "availableLanguage": ["en", "hi"]
        }
      ]
    },
    {
      "@type": "MedicalOrganization",
      "@id": `${baseUrl}/#medical-organization`,
      "name": "TeleDirectMD",
      "url": baseUrl,
      "parentOrganization": { "@id": `${baseUrl}/#organization` },
      "aggregateRating": getAggregateRating()
    },
    {
      "@type": "Physician",
      "@id": `${baseUrl}/about/#physician`,
      "name": "Parth Bhavsar, MD",
      "url": `${baseUrl}/about`,
      "affiliation": { "@id": `${baseUrl}/#organization` },
      "knowsAbout": jld.knowsAbout || [],
      "knowsLanguage": ["en", "hi", "gu", "ur"],
      // FL: TPME5921 Out-of-State Telehealth Provider Registration per Fla. Stat. § 456.47(4).
      // Issuing authority: Florida Department of Health. Primary medical license: Georgia.
      // Required for FL advertising-law defensive posture; misrepresentation = § 458.331(1)(d) violation.
      ...(state.abbr === 'FL' ? {
        "identifier": [
          { "@type": "PropertyValue", "propertyID": "FL Telehealth Provider Registration", "value": "TPME5921" }
        ],
        "hasCredential": {
          "@type": "EducationalOccupationalCredential",
          "name": "Florida Out-of-State Telehealth Provider Registration (TPME5921)",
          "credentialCategory": "Telehealth Provider Registration",
          "recognizedBy": {
            "@type": "GovernmentOrganization",
            "name": "Florida Department of Health",
            "url": "https://flhealthsource.gov/telehealth/"
          },
          "url": "https://flhealthsource.gov/telehealth/"
        }
      } : {}),
      ...getReviewBlock()
    },
    {
      "@type": "AdministrativeArea",
      "@id": `${stateUrl}#state`,
      "name": state.name,
      "sameAs": state.sameAs || `https://en.wikipedia.org/wiki/${encodeURIComponent(state.name)}`
    },
    {
      "@type": "MedicalAudience",
      "@id": `${pageUrl}#audience`,
      "audienceType": "Patient"
    }
  ];

  // Guidelines
  const guidelineIds = [];
  if (jld.guidelines) {
    for (const g of jld.guidelines) {
      const gId = `${pageUrl}#guideline-${g.id}`;
      guidelineIds.push({ "@id": gId });
      graph.push({
        "@type": "MedicalGuideline",
        "@id": gId,
        "name": g.name,
        "url": g.url,
        "publisher": { "@type": "Organization", "name": g.publisher }
      });
    }
  }

  // MedicalWebPage
  graph.push({
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": condition.hero.h1,
    "description": jld.webpageDescription,
    "inLanguage": "en-US",
    "breadcrumb": { "@id": `${pageUrl}#breadcrumbs` },
    "isPartOf": { "@id": `${baseUrl}/#website` },
    "about": { "@id": `${pageUrl}#condition` },
    "mainEntity": { "@id": `${pageUrl}#condition` },
    "publisher": { "@id": `${baseUrl}/#organization` },
    "author": { "@id": `${baseUrl}/about/#physician` },
    "datePublished": contentDate('conditionPages'),
    "dateModified": today,
    "dateReviewed": today,
    "reviewedBy": { "@id": `${baseUrl}/about/#physician` },
    "audience": { "@id": `${pageUrl}#audience` },
    "isBasedOn": guidelineIds,
    "citation": [...refs.map((r) => r.url), ...getStateSources(stateTpl, condition.conditionSlug).map((c) => c.url)],
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [
        "h1",
        ".tdmd-hero-sub",
        `#${state.slug}-${condition.conditionSlug}-faq .tdmd-faq-question`
      ]
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "@id": `${baseUrl}/images/tdmd-og-navy.png`,
      "url": `${baseUrl}/images/tdmd-og-navy.png`
    }
  });

  // Anatomy
  if (jld.anatomy) {
    graph.push({
      "@type": "AnatomicalStructure",
      "@id": `${pageUrl}#anatomy`,
      "name": jld.anatomy
    });
  }

  // Risk factors
  const riskFactorIds = [];
  if (jld.riskFactors) {
    for (let i = 0; i < jld.riskFactors.length; i++) {
      const rfId = `${pageUrl}#risk-${i}`;
      riskFactorIds.push({ "@id": rfId });
      graph.push({
        "@type": "MedicalRiskFactor",
        "@id": rfId,
        "name": jld.riskFactors[i]
      });
    }
  }

  // Medicines, marked up as MedicalTherapy, not Drug. schema.org files Drug
  // under Product, so Google reads each Drug node as a product snippet and
  // flags it for missing offers, review or aggregateRating. We don't sell
  // drugs and can't add those, so the medicine name rides on a therapy node.
  const drugIds = [];
  if (jld.drugs) {
    for (const drug of jld.drugs) {
      const dId = `${pageUrl}#drug-${drug.id}`;
      drugIds.push({ "@id": dId });
      graph.push({
        "@type": "MedicalTherapy",
        "@id": dId,
        "name": drug.name
      });
    }
  }

  // MedicalCondition
  graph.push({
    "@type": "MedicalCondition",
    "@id": `${pageUrl}#condition`,
    "name": jld.conditionName,
    "alternateName": jld.conditionAlternateNames || [],
    "description": jld.conditionDescription,
    "code": { "@type": "MedicalCode", "code": jld.primaryIcd10, "codingSystem": "ICD-10-CM" },
    ...(jld.anatomy ? { "associatedAnatomy": { "@id": `${pageUrl}#anatomy` } } : {}),
    "signOrSymptom": (jld.symptoms || []).map((s) => ({ "@type": "MedicalSymptom", "name": s })),
    "riskFactor": riskFactorIds,
    "possibleComplication": jld.complications || [],
    "epidemiology": jld.epidemiology || "",
    "possibleTreatment": [
      ...drugIds,
      ...(jld.treatments || []).map((t) => ({ "@type": "MedicalTherapy", "name": t }))
    ],
    "typicalTest": (jld.tests || []).map((t) => ({ "@type": "MedicalTest", "name": t })),
    "relevantSpecialty": (jld.specialties || []).map((s) => ({ "@type": "MedicalSpecialty", "name": s })),
    "guideline": guidelineIds
  });

  // MedicalProcedure (service)
  graph.push({
    "@type": "MedicalProcedure",
    "@id": `${pageUrl}#service`,
    "name": `Adult ${condition.conditionName} Video Visit in ${state.name}`,
    "procedureType": "Telemedicine consultation",
    "description": jld.serviceDescription,
    "areaServed": [{ "@id": `${stateUrl}#state` }],
    "howPerformed": "Secure real-time video consultation with symptom review, red-flag screening, and treatment planning.",
    "offers": {
      "@type": "Offer",
      "url": `${baseUrl}/book-online/`,
      "price": "79",
      "priceCurrency": "USD",
      "description": `Transparent flat $79 self-pay option for an adult video visit in ${state.name}. Insurance is not required but select plans are accepted in some states.`,
      "eligibleRegion": `US-${state.abbr}`,
      "availability": "https://schema.org/InStock"
    }
  });

  // Pharmacies
  const pharmacyNames = state.pharmacies || ['CVS Pharmacy', 'Walgreens', 'Walmart Pharmacy'];
  for (const pName of pharmacyNames) {
    const pId = pName.toLowerCase().replace(/[^a-z0-9]/g, '');
    graph.push({
      "@type": "Pharmacy",
      "@id": `${pageUrl}#pharmacy-${pId}`,
      "name": pName,
      "areaServed": { "@id": `${stateUrl}#state` }
    });
  }

  // ── Inline insurance JSON-LD (hybrid consolidation pattern, 2026-05-28) ──
  // MedicalBusiness.acceptedInsurance array for AI extractors + per-payer FAQ Q&A pairs
  // merged into the existing FAQPage. Only renders for states with an active payer roster.
  // ROLLOUT GATE (2026-06-05): TX-only. Must match the gate in app/[slug]/[conditionSlug]/page.js.
  const INLINE_INSURANCE_ENABLED_STATES = new Set(['TX', 'FL']);
  const jsonLdInsuranceGate = state.abbr && INLINE_INSURANCE_ENABLED_STATES.has(state.abbr);
  const activeInsurers = jsonLdInsuranceGate ? getActiveInsurers(state.abbr) : [];
  const pendingInsurers = jsonLdInsuranceGate ? getPendingInsurers(state.abbr) : [];
  const insuranceFaqItems = [];
  if (activeInsurers.length > 0) {
    graph.push({
      "@type": "MedicalBusiness",
      "@id": `${pageUrl}#payer-coverage`,
      "name": `TeleDirectMD insurance coverage — ${condition.conditionName} in ${state.name}`,
      "areaServed": [{ "@id": `${stateUrl}#state` }],
      "acceptedInsurance": activeInsurers.map((p) => ({
        "@type": "HealthInsurancePlan",
        "name": p.displayName || p.name,
        ...(p.plans ? { "description": p.plans } : {}),
        ...(p.effectiveDate ? { "validFrom": p.effectiveDate } : {})
      }))
    });
    for (const p of activeInsurers) {
      const display = p.displayName || p.name;
      // Strip trailing ' Treatment' from conditionName for natural FAQ wording — 'UTI Treatment' → 'UTI'
      // (the question template already implies treatment context: 'cover online UTI in Texas?')
      const condNameForQ = condition.conditionName.replace(/\s+Treatment$/i, '');
      insuranceFaqItems.push({
        question: `Does ${display} cover online ${condNameForQ.toLowerCase()} treatment in ${state.name}?`,
        answer: `TeleDirectMD accepts ${display} in ${state.name} for ${condNameForQ.toLowerCase()} visits. We verify your specific plan benefits before your appointment. Your standard plan copay applies in place of the $79 self-pay fee.`
      });
    }
  }
  if (pendingInsurers.length > 0) {
    const pendingNames = pendingInsurers.map((p) => p.displayName || p.name).join(' and ');
    insuranceFaqItems.push({
      question: `Is ${pendingNames} accepted for telehealth visits in ${state.name}?`,
      answer: `TeleDirectMD is actively expanding payer relationships in ${state.name}. ${pendingNames} ${pendingInsurers.length === 1 ? 'is' : 'are'} pending and not yet in-network. For up-to-date coverage information, contact our intake team before booking, or use the $79 self-pay option which is HSA/FSA eligible.`
    });
  }

  // FAQPage — merges condition FAQ + per-payer Q&A pairs + per-state FAQs
  const conditionFaqItems = dropPayerFaqsForSelfPayState(condition.faq?.items || [], stateTpl);
  const stateFaqItems = (stateTpl && Array.isArray(stateTpl.stateFaqs)) ? stateTpl.stateFaqs.filter((f) => !(f && f.hubOnly)) : [];
  // Condition x state questions (conditionOverrides[slug].faqs), same order as the visible FAQ.
  const conditionOverride = stateTpl && stateTpl.conditionOverrides && condition.slug
    ? stateTpl.conditionOverrides[condition.slug] : null;
  const conditionStateFaqItems = conditionOverride && Array.isArray(conditionOverride.faqs) ? conditionOverride.faqs : [];
  const allFaqItems = [...conditionFaqItems, ...insuranceFaqItems, ...conditionStateFaqItems, ...stateFaqItems];
  if (allFaqItems.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      "isPartOf": { "@id": `${pageUrl}#webpage` },
      "mainEntity": allFaqItems.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": { "@type": "Answer", "text": item.answer }
      }))
    });
  }

  // HowTo — booking steps
  graph.push({
    "@type": "HowTo",
    "@id": `${pageUrl}#howto`,
    "name": `How to See a Doctor Online for ${condition.conditionName} in ${state.name}`,
    "description": `Book a same-day video visit with a licensed MD in ${state.name} for ${condition.conditionName}, with no waiting room, for a flat $79.`,
    "totalTime": "PT15M",
    "estimatedCost": { "@type": "MonetaryAmount", "currency": "USD", "value": "79" },
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Book your visit online",
        "text": `Go to teledirectmd.com/book-online, select ${condition.conditionName} as your reason for visit, and choose a same-day or next-day appointment slot. No referral needed.`,
        "url": `${baseUrl}/book-online`
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Complete your intake form",
        "text": "Fill in your symptoms, medical history, current medications, and any allergies. This takes about 2 minutes and lets your physician prepare before your visit."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "See your MD via secure video",
        "text": `Connect with a board-certified physician licensed in ${state.name} through an encrypted video call. Your doctor will review your symptoms, perform a clinical assessment, and discuss your treatment options.`
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Receive your treatment plan and prescription",
        "text": `If clinically appropriate, your physician will send a prescription electronically to your preferred ${state.name} pharmacy, usually within an hour of the visit; pickup time depends on the pharmacy. You will also receive written follow-up guidance.`
      }
    ]
  });

  // 2026-06-10: per-state Physician credential schema.
  // Renders only when stateTpl.stateCompliance has the license + board info.
  // Gives AI extractors a clean credential signal per state, citable to the
  // state board's verification URL.
  if (stateTpl && stateTpl.stateCompliance && stateTpl.stateCompliance.licenseNumber) {
    const sc = stateTpl.stateCompliance;
    graph.push({
      "@type": "Physician",
      "@id": `${pageUrl}#physician-${state.slug}`,
      "name": "Parth Bhavsar, MD",
      "medicalSpecialty": "GeneralPractice",
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": sc.credentialCategory || "license",
        "identifier": sc.licenseNumber,
        "recognizedBy": {
          "@type": "GovernmentOrganization",
          "name": sc.boardName || "State Medical Board",
          "url": sc.boardUrl || sc.verifyUrl
        },
        "validIn": {
          "@type": "AdministrativeArea",
          "name": state.name
        },
        ...(sc.verifyUrl ? { "url": sc.verifyUrl } : {}),
        ...(sc.dateIssued ? { "validFrom": sc.dateIssued } : {}),
        // A past expiry date tells search engines the license lapsed; omit it until renewed dates are entered.
        ...(sc.dateExpires && sc.dateExpires >= new Date().toISOString().slice(0, 10) ? { "validThrough": sc.dateExpires } : {})
      },
      "sameAs": [
        `https://npiregistry.cms.hhs.gov/provider-view/1104323203`
      ]
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}
