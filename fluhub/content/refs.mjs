import { REFS_CARE } from "./refs-care.mjs";
import { REFS_VAX } from "./refs-vax.mjs";

// Every clinical source FluHub cites, with the version/date that was checked.
// Add new sources here; pages cite them by key.
export const REFS = {
  cdcAntiviralClin: { label: "CDC. Influenza Antiviral Medications: Summary for Clinicians", url: "https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html", date: "updated December 18, 2026" },
  cdcCoca2025: { label: "CDC COCA Call. 2025–2026 Clinical Recommendations for Seasonal Influenza Prevention and Control (transcript)", url: "https://www.cdc.gov/coca/media/pdfs/2025/COCA-Call-Transcript_12.11.2025.pdf", date: "December 11, 2025" },
  cdcTreatPatient: { label: "CDC. Treatment of Flu", url: "https://www.cdc.gov/flu/treatment/index.html", date: "updated September 2, 2025" },
  idsa2018: { label: "Uyeki TM, et al. Clinical Practice Guidelines by the Infectious Diseases Society of America: 2018 Update on Diagnosis, Treatment, Chemoprophylaxis, and Institutional Outbreak Management of Seasonal Influenza. Clin Infect Dis 2019;68(6):e1–e47", url: "https://doi.org/10.1093/cid/ciy866", date: "current IDSA guideline" },
  tamifluLabel: { label: "Tamiflu (oseltamivir) prescribing information, DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=ee3c9555-60f2-4f82-a760-11983c86e97b", date: "DailyMed version published December 19, 2025" },
  xofluzaLabel: { label: "Xofluza (baloxavir marboxil) prescribing information", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/210854s023,214410s008lbl.pdf", date: "revised May 2025" },
  rapivabLabel: { label: "Rapivab (peramivir) prescribing information", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/206426s009lbl.pdf", date: "revised June 2024" },
  relenzaLabel: { label: "Relenza (zanamivir) prescribing information", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021036s034lbl.pdf", date: "revised October 2023" },
  fdaGenericBaloxavir: { label: "FDA. FDA approves first single-dose generic treatment for influenza", url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-single-dose-generic-treatment-influenza", date: "June 17, 2026" },
  cdcHighRisk: { label: "CDC. People at Increased Risk for Flu Complications", url: "https://www.cdc.gov/flu/highrisk/index.htm", date: "updated September 11, 2024" },
  cdcChildren: { label: "CDC. Flu and Children", url: "https://www.cdc.gov/flu/highrisk/children.html", date: "updated June 16, 2026" },
  cdcSigns: { label: "CDC. Signs and Symptoms of Flu (emergency warning signs)", url: "https://www.cdc.gov/flu/signs-symptoms/index.html", date: "updated August 26, 2024" },
  cdcTestingGuide: { label: "CDC. Guide for considering influenza testing when influenza viruses are circulating in the community", url: "https://www.cdc.gov/flu/hcp/testing-methods/consider-influenza-testing.html", date: "updated December 19, 2025" },
  cdcRidt: { label: "CDC. Rapid Influenza Diagnostic Tests", url: "https://www.cdc.gov/flu/hcp/testing-methods/clinician_guidance_ridt.html", date: "updated June 22, 2026" },
  fdaHomeTest: { label: "FDA. FDA authorizes marketing of first home flu and COVID-19 combination test outside of emergency use authorities", url: "https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-first-home-flu-and-covid-19-combination-test-outside-emergency-use", date: "October 7, 2024" },
  cdcFluVsCovid: { label: "CDC. Similarities and Differences between Flu and COVID-19", url: "https://www.cdc.gov/flu/about/flu-vs-covid19.html", date: "updated September 17, 2024" },
  cdcWhenSick: { label: "CDC. Preventing Spread of Respiratory Viruses When You're Sick", url: "https://www.cdc.gov/respiratory-viruses/prevention/precautions-when-sick.html", date: "updated August 18, 2025" },
  fluview2620: { label: "CDC FluView, Week 20 ending May 23, 2026 (antiviral susceptibility)", url: "https://www.cdc.gov/fluview/surveillance/2026-week-20.html", date: "May 29, 2026" },
  fluview2645: { label: "CDC FluView, Week 45 ending November 14, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-45.html", date: "November 20, 2026" },
  fluview2646: { label: "CDC FluView, Week 46 ending November 21, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-46.html", date: "November 30, 2026" },
  fluview2647: { label: "CDC FluView, Week 47 ending November 28, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-47.html", date: "December 4, 2026" },
  fluview2648: { label: "CDC FluView, Week 48 ending December 5, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-48.html", date: "December 11, 2026" },
  fluview2649: { label: "CDC FluView, Week 49 ending December 12, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-49.html", date: "December 18, 2026" },
  remapcap2026: { label: "REMAP-CAP Investigators. Oseltamivir for critically ill patients with influenza (REMAP-CAP): an open-label, randomised, controlled, adaptive platform trial. Lancet 2026", url: "https://doi.org/10.1016/S0140-6736(26)02249-X", date: "published online December 16, 2026" },
  cdcClinNotice2026: { label: "CDC. Influenza Antiviral Medications: Summary for Clinicians, Notice for Clinicians on the oseltamivir trial in critically ill patients", url: "https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html", date: "checked December 19, 2026" },
  fluview2638: { label: "CDC FluView, Week 38 ending September 26, 2026", url: "https://www.cdc.gov/fluview/surveillance/2026-week-38.html", date: "October 2, 2026" },
  medlineReye: { label: "MedlinePlus (NIH). Reye syndrome", url: "https://medlineplus.gov/ency/article/001565.htm", date: "" },

  // vaccines
  fdaComposition: { label: "FDA. Influenza Vaccine Composition for the 2026–2027 U.S. Influenza Season", url: "https://www.fda.gov/vaccines-blood-biologics/vaccines/influenza-vaccine-composition-2026-2027-us-influenza-season", date: "March 13, 2026" },
  cdcSeason2627: { label: "CDC. 2026–2027 Flu Season", url: "https://www.cdc.gov/flu/season/2026-2027.html", date: "updated September 29, 2026" },
  cdcIccs: { label: "CDC. Interim Clinical Considerations for the Use of Seasonal Influenza Vaccines in the United States, 2026–2027", url: "https://www.cdc.gov/flu/hcp/vax-summary/seasonal-influenza-vaccines.html", date: "September 1, 2026" },
  mmwrAcip2025: { label: "Grohskopf LA, et al. Prevention and Control of Seasonal Influenza with Vaccines: ACIP Recommendations, 2025–26. MMWR 2025;74(32)", url: "https://www.cdc.gov/mmwr/volumes/74/wr/mm7432a2.htm", date: "August 28, 2025" },
  cdcKeyFacts: { label: "CDC. Key Facts About Seasonal Flu Vaccine", url: "https://www.cdc.gov/flu/vaccines/keyfacts.html", date: "September 1, 2026" },
  cdcCoadmin: { label: "CDC. Getting a Flu Vaccine and Other Vaccines at the Same Time", url: "https://www.cdc.gov/flu/vaccines/coadministration.html", date: "September 1, 2026" },
  cdcVaxSafety: { label: "CDC. Vaccine Safety: Flu Vaccines", url: "https://www.cdc.gov/vaccine-safety/vaccines/flu.html", date: "December 20, 2024" },
  fdaFluMistHome: { label: "FDA. FDA Approves Nasal Spray Influenza Vaccine for Self- or Caregiver-Administration", url: "https://www.fda.gov/news-events/press-announcements/fda-approves-nasal-spray-influenza-vaccine-self-or-caregiver-administration", date: "September 20, 2024" },
  mmwrVe2026: { label: "Interim Estimates of 2025–26 Seasonal Influenza Vaccine Effectiveness. MMWR 2026;75(9):116–123", url: "https://www.cdc.gov/mmwr/volumes/75/wr/mm7509a2.htm", date: "March 12, 2026" },
  cdcPastVe: { label: "CDC. Past Seasons' Vaccine Effectiveness Estimates", url: "https://www.cdc.gov/flu-vaccines-work/php/effectiveness-studies/past-seasons-estimates.html", date: "updated March 16, 2026" },
  cdcCoverage2526: { label: "CDC FluVaxView. Flu Vaccination Coverage, United States, 2025–26 Influenza Season", url: "https://www.cdc.gov/fluvaxview/coverage-by-season/2025-2026.html", date: "October 8, 2026" },
  cdcPrevented2425: { label: "CDC. Flu Illnesses, Medical Visits, and Hospitalizations Prevented by Vaccination, 2024–2025", url: "https://www.cdc.gov/flu-burden/php/data-vis-vac/2024-2025-prevented.html", date: "March 12, 2026" },
  aapFlu2627: { label: "AAP (HealthyChildren.org). AAP Flu Prevention Recommendations for 2026–27", url: "https://www.healthychildren.org/English/news/Pages/aap-(influenza)-flu-prevention-recommendations-for-2026-27.aspx", date: "August 10, 2026" },
  aafp2026: { label: "AAFP. AAFP Announces Fall Immunization Recommendations", url: "https://www.aafp.org/media-center/press-releases/aafp-announces-fall-immunization-recommendations-to-protect-patients-and-communities", date: "September 2, 2026" },
  acog2026: { label: "Contemporary OB/GYN. ACOG 2026–27 respiratory virus immunization recommendations in pregnancy", url: "https://www.contemporaryobgyn.net/view/acog-2026-27-respiratory-virus-immunization-recommendations-pregnancy", date: "September 2026" },
  aphaInjunction: { label: "APHA. Federal judge blocks immunization schedule changes", url: "https://www.apha.org/news-and-media/news-releases/apha-news-releases/federal-judge-blocks-immunization-schedule-changes", date: "March 16, 2026" },
  ahcjInjunction: { label: "Association of Health Care Journalists. Federal judge halts HHS ACIP vaccine decisions: what to know", url: "https://healthjournalism.org/blog/2026/03/federal-judge-halts-hhs-acip-vaccine-decisions-what-to-know/", date: "March 18, 2026" },
  statThimerosal: { label: "STAT. Kennedy approves ACIP recommendation to remove thimerosal from flu vaccines", url: "https://www.statnews.com/2025/07/23/kennedy-approves-acip-recommendation-thimerosal-removed-from-flu-vaccines/", date: "July 23, 2025" },
  statAppeal: { label: "STAT. HHS appealing ACIP vaccine policy ruling", url: "https://www.statnews.com/2026/04/29/hhs-appealing-acip-vaccine-policy-lawsuit-ruling/", date: "April 29, 2026" },
  mflusiva: { label: "Healthcare Dive. FDA approves Moderna's mRNA flu vaccine mFLUSIVA", url: "https://www.healthcaredive.com/news/moderna-fda-approve-mflusiva-seasonal-influenza/827180/", date: "August 6, 2026" },
  nycLetter: { label: "NYC Health Department. 2026–2027 Seasonal Influenza Vaccine provider letter", url: "https://www.nyc.gov/assets/doh/downloads/pdf/letters/2026/2026-2027-seasonal-flu-vax-kick-off-vfc-flu-vaccine-ordering.pdf", date: "2026" },
  wcha: { label: "Washington State DOH. West Coast Health Alliance 2026–2027 respiratory virus season immunization recommendations", url: "https://doh.wa.gov/newsroom/west-coast-health-alliance-2026-2027-respiratory-virus-season-immunization-recommendations", date: "September 4, 2026" },
  healthcareGov: { label: "HealthCare.gov. Preventive care benefits for adults", url: "https://www.healthcare.gov/preventive-care-adults/", date: "" },
  medicareFlu: { label: "Medicare.gov. Flu shots", url: "https://www.medicare.gov/coverage/flu-vaccines", date: "" },
  vaccinesGovDataset: { label: "data.cdc.gov. Vaccines.gov: Flu vaccinating provider locations (dataset description)", url: "https://data.cdc.gov/d/bugr-bbfr", date: "not updated after July 2024" },
  hrsa: { label: "HRSA. Find a Health Center", url: "https://findahealthcenter.hrsa.gov/", date: "" },

  // bird flu
  cdcH5Situation: { label: "CDC. H5 Bird Flu: Current Situation", url: "https://www.cdc.gov/bird-flu/situation-summary/index.html", date: "updated December 4, 2026" },
  yakimaH5: { label: "Yakima Health District. Provider alert: update on avian influenza in Yakima County", url: "https://providers.yakimahealthdistrict.org/2026/11/provider-alert-update-on-avian-influenza-in-yakima-county/", date: "November 6, 2026" },
  cdcH5Monitoring: { label: "CDC. A(H5) Bird Flu Surveillance and Human Monitoring", url: "https://www.cdc.gov/bird-flu/h5-monitoring/index.html", date: "updated December 4, 2026, data through November 28, 2026" },
  mmwrH5N5: { label: "First Human Infection with Avian Influenza A(H5N5) Virus, Washington, 2025. MMWR 2026;75(17)", url: "https://www.cdc.gov/mmwr/volumes/75/wr/mm7517a2.htm", date: "May 7, 2026" },
  cdcH5Global: { label: "CDC. Global H5N1 human cases summary", url: "https://www.cdc.gov/bird-flu/spotlights/global-summary-06262026.html", date: "June 26, 2026" },
  fluview2632: { label: "CDC FluView, Week 32 2026 (variant influenza cases)", url: "https://www.cdc.gov/fluview/surveillance/2026-week-32.html", date: "August 21, 2026" },
  cdcOutlook2627: { label: "CDC. 2026–2027 Respiratory Disease Season Outlook", url: "https://www.cdc.gov/cfa-qualitative-assessments/php/data-research/season-outlook26-27.html", date: "September 23, 2026" },
  cdcFluviewOverview: { label: "CDC. U.S. Influenza Surveillance: Purpose and Methods", url: "https://www.cdc.gov/fluview/overview/index.html", date: "updated December 2, 2025" },
  cdcAriLevels: { label: "CDC. Respiratory Illnesses Data Channel: Illness Levels Over Time", url: "https://www.cdc.gov/respiratory-viruses/data/activity-levels.html", date: "updated October 2, 2026" },
  cdcSeason2526: { label: "CDC. 2025–2026 Flu Season", url: "https://www.cdc.gov/flu/season/2025-2026.html", date: "updated September 1, 2026" },
};

Object.assign(REFS, REFS_CARE, REFS_VAX);

/** Build a numbered reference list for a page and a cite() bound to it. */
export function refSet(keys) {
  const list = keys.map((k, i) => ({ id: i + 1, key: k, ...REFS[k] }));
  const num = Object.fromEntries(list.map((r) => [r.key, r.id]));
  const c = (...ks) => `<span class="cite">${ks.map((k) => { if (!num[k]) throw new Error("ref not in page set: " + k); return `<a href="#ref-${num[k]}">[${num[k]}]</a>`; }).join("")}</span>`;
  return { list, c };
}
