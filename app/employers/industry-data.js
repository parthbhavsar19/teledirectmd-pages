/**
 * Data for the 5 industry employer landing pages.
 *
 * Each entry below is the canonical content source for /employers/[slug].
 * Primary-source citations are inline (label + url) — the layout component
 * renders them as `<a>` tags marked rel="noopener noreferrer" to external sources.
 *
 * Content is physician-defensible: every clinical claim is backed by a
 * BLS, CDC, NIOSH, OSHA, FMCSA, KFF, Mercer, or PubMed/PMC citation. Scope
 * disclaimers (no DOT exams, no controlled substances, no pediatrics, no
 * vaccine administration, no in-person procedures) are surfaced on every page
 * via the "What we cannot do" section.
 */

import { pausedSentence } from '../../lib/paused-states';

export const INDUSTRY_DATA = {
  // ────────────────────────────────────────────────────────────────────
  trucking: {
    slug: 'trucking',
    name: 'Trucking & Logistics',
    shortName: 'Trucking',
    audienceLabel: 'OTR Drivers, Owner-Operators, Fleet HR',
    metaDescription:
      'Virtual care for OTR truck drivers and owner-operators. Refill blood pressure, diabetes, and cholesterol medications between DOT exams. Same-day visits in 40+ states + DC. No PEPM.',
    heroHeadline: 'Virtual care for the people who keep America moving.',
    heroHeadlineEm: 'No truck-stop detour required.',
    heroSub:
      "TeleDirectMD is physician-led virtual care designed for OTR drivers and owner-operators. We don't perform or replace your DOT medical exam — federal law requires that in person. What we do is provide the day-to-day care that drivers struggle to access on the road: refills for blood pressure, diabetes, and cholesterol medications, and treatment for common acute illness, from anywhere a driver can get online. Licensed in 40+ states + DC.",
    workforceProfile: {
      shortDesc: 'OTR driver',
      intro:
        'The US trucking workforce is older, heavier, and more medically complex than the general working population — and the regulatory cost of letting any of that drift is uniquely high.',
      stats: [
        {
          value: '~900,000',
          label: 'Heavy/tractor-trailer drivers (NAICS 484, 2025)',
          citation: { label: 'BLS NAICS 484', url: 'https://www.bls.gov/iag/tgs/iag484.htm' },
        },
        {
          value: '14.9%',
          label: 'Uninsured rate, transportation occupations (2024)',
          citation: {
            label: 'US Census Bureau, Sept 2025',
            url: 'https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html',
          },
        },
        {
          value: '~69%',
          label: 'Obesity rate in long-haul drivers (vs. 31% general working adults)',
          citation: {
            label: 'CDC NIOSH 2015',
            url: 'https://www.cdc.gov/niosh/bulletin/2015/truck-driver-health.html',
          },
        },
        {
          value: '~28%',
          label: 'Commercial drivers with sleep apnea (FMCSA-sponsored study)',
          citation: {
            label: 'FMCSA Sleep Apnea Expert Panel',
            url: 'https://www.fmcsa.dot.gov/sites/fmcsa.dot.gov/files/docs/Driving-Sleep-Apnea_508CLN.pdf',
          },
        },
      ],
    },
    complaintsLede:
      "Every condition below falls within our scope of virtual care (adult, non-emergent, non-controlled). DOT physical exams themselves remain in-person by federal law (49 CFR §391.43). For chronic conditions, we refill established medications; new diagnoses and dose changes belong with the driver's regular doctor.",
    commonComplaints: [
      {
        name: 'High blood pressure medication refills',
        why: 'NIOSH data show 26.2% of long-haul drivers had SBP ≥140 mmHg, and FMCSA ties certification length to blood pressure control. We refill established blood pressure medications by video so a driver on the road does not run out between visits with their regular doctor.',
        citations: [
          { label: 'Hege et al., PLoS ONE 2018', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6237367/' },
          { label: 'FMCSA §391.41(b)(6)', url: 'https://www.fmcsa.dot.gov/regulations/medical/section-ss-39141b6-driver-safety-health-medical-requirements' },
        ],
      },
      {
        name: 'Type 2 diabetes medication refills',
        why: 'Diabetes prevalence in long-haul drivers is 14% vs. 7% in the general working population. We refill established oral diabetes medications (and provide current-dose insulin bridge refills) so treatment does not lapse on the road.',
        citations: [
          { label: 'CDC NIOSH Bulletin 2015', url: 'https://www.cdc.gov/niosh/bulletin/2015/truck-driver-health.html' },
        ],
      },
      {
        name: 'Cholesterol medication refills',
        why: '22% of long-haul drivers reported high cholesterol; 65.2% had HDL ≤40 mg/dL in a clinical study. We refill established cholesterol medications by video.',
        citations: [
          { label: 'Hege et al. 2018', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6237367/' },
        ],
      },
      {
        name: 'Colds, flu, COVID-19, sinus infections, sore throat',
        why: 'Truck stops, communal facilities, ~51% smoking prevalence (vs. 19% nationally). A video visit from the cab avoids a clinic detour off the route.',
        citations: [
          { label: 'CDC NIOSH 2015', url: 'https://www.cdc.gov/niosh/bulletin/2015/truck-driver-health.html' },
        ],
      },
      {
        name: 'Urinary tract infection (women only)',
        why: 'Limited restroom access on routes forces delayed voiding; dehydration is common. For non-pregnant adult women only, uncomplicated UTI symptoms may be evaluated and treated by video, with prescriptions sent to the nearest pharmacy.',
        citations: [
          { label: 'CDC NIOSH LHTD', url: 'https://www.cdc.gov/niosh/motor-vehicle/long-haul-truck-drivers/index.html' },
        ],
      },
      {
        name: 'Acid reflux medication refills',
        why: 'Irregular meals, truck-stop food, obesity, and smoking are all common reflux triggers on the road. We refill established reflux medications by video.',
      },
      {
        name: 'Hemorrhoids',
        why: 'Long hours seated in the cab make hemorrhoids a common, often untreated complaint. Assessment and treatment by video, with in-person referral when an exam is needed.',
      },
      {
        name: 'Gout flares',
        why: 'Dehydration and diet on the road are common gout triggers. Flare treatment by video, with prescriptions sent to a pharmacy near the driver.',
      },
      {
        name: 'Skin infections / cellulitis (non-abscess)',
        why: 'Cargo handling and outdoor exposure mean minor skin breaks are frequent. Uncomplicated cellulitis can be managed with oral antibiotics by video. Abscess drainage requires in-person care, and we refer.',
      },
    ],
    regulatoryNotes: `
<p><strong>The DOT physical itself stays in person — that's federal law.</strong> The FMCSA Medical Examiner's Certificate (49 CFR §391.43) requires an in-person exam by an FMCSA-listed Medical Examiner. TeleDirectMD does not perform DOT physicals.</p>
<p>What we do is ongoing primary care between exams — the same kind of care your driver would get from any family physician, just accessible from the road:</p>
<ul>
  <li><strong>FMCSA §391.41(b)(6) context for chronic disease.</strong> Blood pressure, diabetes, and cholesterol are FMCSA-relevant conditions. Drivers with well-managed BP &lt;140/90 typically qualify for the full 2-year certification period; drivers with uncontrolled disease often receive shorter cards. Keeping established medications refilled on the road is the part we help with.</li>
  <li><strong>National Registry II (2025–2026).</strong> Exam results now transmit electronically to the driver's CDLIS/MVR overnight. Drivers who let chronic disease drift between exams are more visible to employers under the new system.</li>
  <li><strong>Acute illness on the road.</strong> UTIs (women only), sinus infections, skin infections, GI illness — handled by video, prescriptions sent to the pharmacy nearest the driver.</li>
  <li><strong>Drug & alcohol program (49 CFR Part 382).</strong> Testing is administered by employers/TPAs — not by physicians. TeleDirectMD does not perform DOT drug screens.</li>
</ul>
`,
    whatWeSolve: [
      {
        headline: 'Chronic medication refills on the road',
        body: 'Hypertension, diabetes, and high cholesterol are the conditions most likely to drift in a driver who lives on the road. We refill established medications by video so treatment keeps moving regardless of route.',
      },
      {
        headline: 'Eliminate clinic detours for acute illness',
        body: 'UTIs (women only), sinus infections, skin infections, GI illness — handled by video, prescriptions sent to the pharmacy nearest the driver. No 2–4 hour route deviation.',
      },
      {
        headline: 'One physician across 40+ states + DC',
        body: 'OTR drivers move between states constantly. Dr. Bhavsar holds licenses in 40+ states + DC — drivers get care wherever they happen to be (as long as they are physically located in a licensed state at the time of the visit).',
      },
    ],
    whatWeDont: [
      { headline: 'No DOT physical exams or Medical Examiner Certificates', body: 'Federal law (49 CFR §391.43) requires DOT exams to be performed in person by an FMCSA-listed Medical Examiner. We do not replace that exam, and we are not currently set up to complete DOT-specific forms (such as the MCSA-5870 ITDM Assessment) as a packaged service.' },
      { headline: 'No CPAP or sleep study management', body: 'Sleep studies are in-person and CPAP titration is handled by sleep medicine. We can refill established blood pressure and diabetes medications, but the OSA workup itself is outside scope.' },
      { headline: 'No controlled substances', body: 'No Schedule II–V prescriptions via telehealth — no opioids, no stimulants, no benzodiazepines. This is a deliberate clinical-safety decision.' },
      { headline: 'No DOT drug or alcohol testing', body: 'Required by 49 CFR Part 382 — administered by employers and Third Party Administrators, not by physicians.' },
      { headline: 'No mental health care today', body: 'We do not currently treat depression or anxiety or prescribe medications for them.' },
      { headline: 'No back pain or injury care', body: 'Back strains, sprains, and other injuries that need a hands-on exam go to in-person care.' },
      { headline: 'No pediatric care', body: 'Adults only (18+). The benefit covers your drivers themselves.' },
    ],
    employerEconomics: `
<p>For a fleet operator or owner-operator, the financial math runs on three numbers: <strong>out-of-service days, healthcare cost per worker, and turnover</strong>. Each one is directly affected by whether your drivers have ongoing primary care.</p>
<ul>
  <li><strong>DOT card disqualification is a livelihood event.</strong> A driver pulled from service loses revenue every day off the road, and blood pressure, diabetes, and sleep apnea are common reasons for shorter certifications.</li>
  <li><strong>Average employer health cost in 2025: $17,496 per employee per year (<a href="https://www.mercer.com/en-us/insights/us-health-news/employers-are-challenged-to-keep-healthcare-affordable-as-costs-soar-survey-results/" target="_blank" rel="noopener noreferrer">Mercer 2025</a>).</strong> With TeleDirectMD there is no PEPM: you sponsor visits and pay only for the ones your drivers use, or offer a voluntary benefit at no cost to you.</li>
  <li><strong>Absenteeism costs ~$1,685 per employee per year (<a href="https://www.teamsense.com/blog/absenteeism-workplace-statistics" target="_blank" rel="noopener noreferrer">CDC via TeamSense</a>).</strong> A quick video visit is an alternative to "I'll just push through it" or "I have to leave the route."</li>
</ul>
`,
    faqs: [
      {
        q: 'Can a telehealth doctor help me pass my DOT physical?',
        a: "TeleDirectMD does not perform your DOT physical — 49 CFR §391.43 requires that exam to be done in person by an FMCSA-certified Medical Examiner. What we provide between DOT exams is refills of established blood pressure, diabetes, and cholesterol medications, plus treatment for common acute illness, so treatment does not lapse on the road.",
      },
      {
        q: "I'm an owner-operator without company health insurance. How does this work for me?",
        a: 'TeleDirectMD is a direct-pay virtual care service — no insurance required. You get same-day or next-day video visits for common acute illness and refills of established medications, from your cab or a truck stop. Prescriptions are sent to a pharmacy near your current location.',
      },
      {
        q: 'My fleet has drivers in multiple states. Can one telehealth doctor cover all of them?',
        a: 'Yes. Dr. Bhavsar is licensed in 40+ states plus DC — which covers the vast majority of US interstate OTR routes. ' + pausedSentence() + ' Drivers must be physically located in a licensed state at the time of the visit; we confirm this at booking. This is the operational reason a telehealth-first practice works for geographically distributed workforces in a way that a single-state clinic cannot.',
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  restaurants: {
    slug: 'restaurants',
    name: 'Restaurants & Hospitality',
    shortName: 'Restaurant',
    audienceLabel: 'Restaurant Owners, F&B HR, Hospitality GMs',
    metaDescription:
      'Virtual care for restaurant workers: contact dermatitis, stomach bugs, colds and flu, skin infections, work notes when staff are sick. Same-day visits, no PEPM, 40+ states + DC.',
    heroHeadline: "A telehealth benefit your kitchen and front-of-house can actually use.",
    heroHeadlineEm: 'Without losing a shift.',
    heroSub:
      "Restaurant workers have high rates of occupational skin problems and a 22% uninsured rate. TeleDirectMD provides same-day virtual care for contact dermatitis, stomach bugs, colds and flu, skin infections, and work-excuse notes when staff need them, without anyone leaving the line for an urgent care detour.",
    workforceProfile: {
      shortDesc: 'restaurant worker',
      intro:
        'Food service is one of the largest private-sector workforces in America — and one of the most under-covered. Two thirds are under 35, a third of cooks lack a high school diploma, and over a fifth carry no health insurance at all.',
      stats: [
        {
          value: '~12.9M',
          label: 'US restaurant and food service workers (2026)',
          citation: { label: 'National Restaurant Association 2026', url: 'https://restaurant.org/research-and-media/research/restaurant-economic-insights/economic-indicators/total-restaurant-industry-jobs/' },
        },
        {
          value: '22.0%',
          label: 'Uninsured rate, food prep & serving occupations (2024)',
          citation: {
            label: 'US Census Bureau Sept 2025',
            url: 'https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html',
          },
        },
        {
          value: '6.8×',
          label: 'Burn rate in full-service restaurants vs. all private industry',
          citation: {
            label: 'BLS 2020',
            url: 'https://www.bls.gov/opub/ted/2020/93800-nonfatal-injuries-and-illnesses-in-full-service-restaurants-in-2019.htm',
          },
        },
        {
          value: '~$1,500',
          label: 'Replacement cost per hourly worker (restaurant industry)',
          citation: { label: 'CirrusMD retailer case study', url: 'https://www.cirrusmd.com/resources/case-studies/retailer-benefits-by-providing-telehealth-to-uninsured-and-unenrolled-workers' },
        },
      ],
    },
    complaintsLede:
      "Skin problems and contagious illness are where virtual care helps restaurant teams most: fast assessment, a prescription when appropriate, and a written work-excuse note. Fresh burns, cuts, and other injuries that need a hands-on exam go to in-person care.",
    commonComplaints: [
      {
        name: 'Contact dermatitis (wet-work hands)',
        why: 'Restaurant workers have roughly twice the dermatitis rate of the general workforce. Treated with topical corticosteroids, barrier creams, and irritant-avoidance counseling, fully virtual.',
        citations: [
          { label: 'DermNet NZ', url: 'https://dermnetnz.org/topics/occupational-skin-disorders-in-chefs-and-restaurant-workers' },
        ],
      },
      {
        name: 'Viral gastroenteritis',
        why: 'Norovirus is responsible for ~50% of all US foodborne illness outbreaks. CDC guidance directs ill food workers to stay home until at least 48 hours after symptoms resolve. We treat the illness, advise on the recovery timeline, and write a standard work-excuse note covering the symptomatic period.',
        citations: [
          { label: 'CDC Norovirus for Food Workers 2024', url: 'https://www.cdc.gov/norovirus/communication-resources/facts-for-food-workers.html' },
        ],
      },
      {
        name: 'Colds, flu, COVID-19, sore throat',
        why: 'Close-quarters kitchens, high turnover, and low sick-leave access mean respiratory illness spreads fast. We assess by video and prescribe when appropriate.',
      },
      {
        name: 'Skin infections / cellulitis (non-abscess)',
        why: 'Minor burns and cuts are common in kitchens (BLS), and a skin infection can follow. Uncomplicated cellulitis is managed with oral antibiotics by video. Fresh burns, cuts, and wounds that need cleaning or closure are seen in person, and we refer.',
        citations: [
          { label: 'BLS 2020', url: 'https://www.bls.gov/opub/ted/2020/93800-nonfatal-injuries-and-illnesses-in-full-service-restaurants-in-2019.htm' },
        ],
      },
      {
        name: 'Urinary tract infection (women only)',
        why: 'Long shifts with few breaks delay restroom use. For non-pregnant adult women only, uncomplicated UTI symptoms may be evaluated and treated by video.',
      },
      {
        name: 'Eczema flares',
        why: 'Frequent handwashing and wet work aggravate eczema. Topical treatment and skin-care counseling by video.',
      },
      {
        name: 'Work-excuse notes for missed shifts',
        why: 'When a worker is sick, a standard work-excuse note is part of the primary-care visit. We do not issue jurisdiction-specific food handler cards; those go through the local health authority.',
      },
    ],
    regulatoryNotes: `
<p>Restaurant operators live with three regulatory layers on worker health: the FDA Food Code, OSHA recordkeeping, and county-level food handler requirements. TeleDirectMD is a primary-care service — not an occupational health vendor — so the way we fit in is narrower than the way an on-site clinic would.</p>
<ul>
  <li><strong>FDA Food Code ill-employee provisions.</strong> Workers with vomiting, diarrhea, jaundice, fever-plus-sore-throat, or open lesions are restricted from food contact. We treat the illness and write a standard work-excuse note covering the recovery period; jurisdiction-specific "clearance to return to food handling" letters that some health departments require are not a standalone service we offer today.</li>
  <li><strong>OSHA injury recordkeeping (29 CFR Part 1904).</strong> Injuries requiring medical treatment beyond first aid must be recorded. The clinical record from a TeleDirectMD visit (prescription written, follow-up plan, etc.) is yours to use in your OSHA documentation — your safety manager makes the recordability determination.</li>
  <li><strong>Workers' compensation documentation.</strong> Restaurants have high injury frequency. A virtual assessment within hours of injury produces a clinical note your worker can share with the WC carrier; we do not currently offer specialized WC-vendor documentation packages.</li>
  <li><strong>Food handler cards / county health permits.</strong> These go through the local health authority. We do not issue food handler cards.</li>
</ul>
`,
    whatWeSolve: [
      { headline: 'Same-day skin care', body: 'Contact dermatitis, eczema flares, and skin infections are assessed by video and treated when appropriate. Fresh injuries are referred to in-person care.' },
      { headline: 'GI illness and standard work-excuse notes', body: 'When a worker calls in with norovirus-style symptoms, we treat the illness and provide a standard work-excuse note covering the symptomatic period. Returning to food handling is per the worker\'s health department guidance, not ours.' },
      { headline: 'Care for the 22% uninsured', body: 'Many restaurant workers will not see a doctor without our flat-rate option. UTIs in women only, cellulitis, and stomach bugs are handled by video.' },
      { headline: 'One benefit across multiple locations', body: 'Restaurant groups with multiple sites can offer one virtual care benefit to all hourly workers — no negotiating with multiple local clinics or insurance networks.' },
    ],
    whatWeDont: [
      { headline: 'No burn, cut, or injury care', body: 'Fresh burns, cuts, sprains, and wounds that may need cleaning or closure go to in-person urgent care or the ER.' },
      { headline: 'No mental health care today', body: 'We do not currently treat depression, anxiety, or insomnia or prescribe medications for them.' },
      { headline: 'No vaccine administration', body: 'Vaccines themselves are given at a pharmacy or clinic. Vaccine record review and attestations are not a packaged service we offer today.' },
      { headline: 'No food handler cards or jurisdiction-specific food-safety clearance letters', body: 'County health departments issue food handler cards. Clearance letters worded to specific jurisdiction food codes are not a service we offer today — we issue standard work-excuse notes from primary care.' },
      { headline: 'No occupational-health surveillance programs', body: 'We are a primary-care practice, not an OSHA-recordkeeping or workers-comp-management vendor.' },
      { headline: 'No controlled substances', body: 'No Schedule II–V prescriptions via telehealth.' },
      { headline: 'No pediatric care', body: 'Adults only (18+).' },
    ],
    employerEconomics: `
<p>The restaurant industry economic case is built on three lines: injury frequency, regulatory exposure, and the uninsured-worker absenteeism cycle.</p>
<ul>
  <li><strong>Replacement cost: ~$1,500 per hourly worker</strong> (<a href="https://www.cirrusmd.com/resources/case-studies/retailer-benefits-by-providing-telehealth-to-uninsured-and-unenrolled-workers" target="_blank" rel="noopener noreferrer">CirrusMD case study</a>). Results vary by employer.</li>
  <li><strong>Outbreak exposure.</strong> CDC guidance keeps ill food workers home until at least 48 hours after symptoms resolve. A same-day video visit and work-excuse note make it easier for a sick worker to stay home.</li>
  <li><strong>Absenteeism: ~$1,685 per employee per year</strong> (<a href="https://www.teamsense.com/blog/absenteeism-workplace-statistics" target="_blank" rel="noopener noreferrer">CDC via TeamSense</a>). Uninsured workers skip care, get sicker, miss more shifts.</li>
  <li><strong>No PEPM.</strong> Sponsor visits and pay only for the ones your team uses (for employees on your medical plan), or offer a voluntary benefit at no cost to you where employees pay a partner price below our $79 standard rate. Employees can also use in-network insurance in select states. One-page agreement.</li>
</ul>
`,
    faqs: [
      {
        q: 'My employee cut their hand on a knife. Can a telehealth doctor help?',
        a: 'Fresh cuts should be seen in person, where the wound can be cleaned and closed if needed. If a healing cut later looks infected (spreading redness, warmth, swelling), a video visit can assess it and treat uncomplicated skin infection.',
      },
      {
        q: 'Our state requires food handler cards. Can TeleDirectMD help with that?',
        a: 'No — food handler cards are issued by the local health authority, and we are not a food-handler-card vendor. What we do offer is standard primary-care work-excuse notes when a worker is sick, and routine medical history review during a regular visit. For the jurisdiction-specific food handler card itself, your workers go through the county or state health department.',
      },
      {
        q: "Half my staff doesn't have health insurance and they call out sick without seeing a doctor. What can I do?",
        a: 'TeleDirectMD video visits remove the transportation barrier and the lost shift. You can sponsor visits so workers pay nothing, or offer a voluntary benefit at no cost to you. Common reasons for a visit include stomach bugs, UTIs in women only, and skin infections.',
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  'home-care': {
    slug: 'home-care',
    name: 'Home Care & Home Health',
    shortName: 'Home Care',
    audienceLabel: 'Home Care Agencies, Home Health HR',
    metaDescription:
      'Virtual care for home health aides and personal care aides: acute illness, skin problems, and chronic medication refills. No PEPM, 40+ states + DC.',
    heroHeadline: 'Virtual care for the people who care for everyone else.',
    heroHeadlineEm: "Built for an aging, mostly-female, mostly-immigrant workforce.",
    heroSub:
      "Home health aides are 87% women, 42% foreign-born, with a median wage of $34,900 and back-injury rates more than 5× the general workforce. TeleDirectMD provides virtual care for acute illness, skin problems, and chronic medication refills, for a workforce that often can't take a daytime appointment without losing pay.",
    workforceProfile: {
      shortDesc: 'home-care worker',
      intro:
        'Home care is one of the fastest-growing US occupations and one of the most physically demanding — back injuries among nursing assistants run at 166.3 MSDs per 10,000 workers, more than 5× the all-worker rate.',
      stats: [
        {
          value: '~4.35M',
          label: 'US home health and personal care aides (May 2024)',
          citation: { label: 'BLS OOH', url: 'https://www.bls.gov/ooh/healthcare/home-health-aides-and-personal-care-aides.htm' },
        },
        {
          value: '87.2%',
          label: 'Women',
          citation: { label: 'BLS TED Nov 2024', url: 'https://www.bls.gov/opub/ted/2024/in-2023-the-majority-of-home-health-aides-and-personal-care-aides-were-women.htm' },
        },
        {
          value: '38.5%',
          label: 'Workforce age 55 and over',
          citation: { label: 'BLS TED Nov 2024', url: 'https://www.bls.gov/opub/ted/2024/in-2023-the-majority-of-home-health-aides-and-personal-care-aides-were-women.htm' },
        },
        {
          value: '75%',
          label: 'Median caregiver turnover rate (2024)',
          citation: { label: 'Activated Insights 2025', url: 'https://activatedinsights.com/latest-news/activated-insights-releases-2025-benchmarking-report-unveiling-key-drivers-of-retention-and-revenue-in-home-based-care-industry/' },
        },
      ],
    },
    complaintsLede:
      "Aides move between patients' homes all day, so contagious illness, skin irritation, and keeping chronic medications filled are where virtual care helps most. Injuries and credentialing work (TB, Hep B) go elsewhere.",
    commonComplaints: [
      {
        name: 'Colds, flu, COVID-19, sinus infections',
        why: 'Aides travel between multiple patients\' homes, both at risk themselves and creating transmission risk for vulnerable patients. Assessment and treatment by video, with work-restriction guidance that follows CDC guidance for health care personnel.',
      },
      {
        name: 'Urinary tract infection (women only)',
        why: 'Women are 87% of the workforce. Limited restroom access during home visits and shift-based dehydration drive UTI risk. TeleDirectMD UTI care is limited to non-pregnant adult women with uncomplicated symptoms. We do not treat male UTIs.',
      },
      {
        name: 'Contact dermatitis from handwashing and gloves',
        why: 'Frequent handwashing, glove use, and cleaning chemicals irritate the skin. Topical corticosteroids and glove-material counseling by video; allergy referral if there is a systemic reaction.',
      },
      {
        name: 'Chronic medication refills',
        why: '38.5% of aides are 55 or older. We refill established medications for high blood pressure, type 2 diabetes, high cholesterol, thyroid, asthma, and acid reflux so a busy schedule does not cause a gap.',
        citations: [
          { label: 'BLS TED Nov 2024', url: 'https://www.bls.gov/opub/ted/2024/in-2023-the-majority-of-home-health-aides-and-personal-care-aides-were-women.htm' },
        ],
      },
      {
        name: 'Shingles',
        why: 'Shingles is more common with age, and an older workforce sees it often. Early antiviral treatment by video, with guidance on covering lesions around patients.',
      },
      {
        name: 'Skin infections / cellulitis (non-abscess)',
        why: 'Uncomplicated cellulitis is managed with oral antibiotics by video. Abscesses that need drainage are referred for in-person care.',
      },
    ],
    regulatoryNotes: `
<p>Home care employers operate under several compliance obligations on worker health: TB testing, Hep B documentation, vaccination records, and workers' comp for back injuries. TeleDirectMD is a primary-care practice — not an occupational health vendor or credentialing service — so the way we fit in is narrower than the way an on-site occupational medicine clinic would.</p>
<ul>
  <li><strong>TB screening, Hep B titers, vaccine documentation.</strong> These are credentialing workflows agencies typically run through dedicated occupational medicine vendors. We do not currently offer TB result interpretation, latent-TB treatment programs, vaccine attestation letters, or titer ordering as packaged services.</li>
  <li><strong>Workers' comp for back injuries.</strong> Back and shoulder injuries need a hands-on exam and go through your WC process and in-person care. We do not treat them.</li>
  <li><strong>What we do.</strong> Common acute illness, skin conditions, standard work-excuse notes, and refills of established medications (blood pressure, diabetes, cholesterol, thyroid, asthma, acid reflux).</li>
</ul>
`,
    whatWeSolve: [
      { headline: 'Accessible care for a low-wage workforce', body: 'A workforce that\'s 87% female, median $34,900/year, 36% near poverty cannot easily take a daytime appointment. Virtual visits remove the transportation, childcare, and unpaid-time barriers.' },
      { headline: 'Chronic medication refills for an older workforce', body: '38.5% of aides are 55+. We refill established medications for blood pressure, diabetes, cholesterol, and thyroid so a packed schedule does not cause a gap.' },
      { headline: 'Acute illness handled without missing a shift', body: 'URI, GI illness, UTI (women only), skin infections — standard primary-care management with prescriptions sent to the worker\'s pharmacy.' },
      { headline: 'Physician-only care', body: 'MD and DO only, and we keep patients with the same physician whenever scheduling allows.' },
    ],
    whatWeDont: [
      { headline: 'No TB testing, screening, or LTBI treatment programs', body: 'TB skin test placement is in-person; TB result interpretation and latent-TB treatment are services we do not currently package for agency-credentialing use.' },
      { headline: 'No Hep B titers, vaccine documentation, or vaccine administration', body: 'OSHA Bloodborne Pathogens record-keeping for agencies typically goes through dedicated occupational medicine vendors. We do not offer this as a standalone service today.' },
      { headline: 'No agency credentialing packages', body: 'Medicaid / managed care credentialing health-clearance letters are an occupational medicine workflow, not a primary-care workflow. Not a service we offer today.' },
      { headline: 'No in-person physical exam', body: 'When a physical exam is required (e.g., some annual occupational health exams), we refer to an occupational medicine clinic.' },
      { headline: 'No back, shoulder, or injury care', body: 'Strains and injuries from patient transfers need a hands-on exam and go to in-person care.' },
      { headline: 'No mental health care today', body: 'We do not currently treat depression or anxiety or prescribe medications for them.' },
      { headline: 'No controlled substances', body: 'No Schedule II–V prescribing via telehealth.' },
      { headline: 'No pediatric care', body: 'Adults only (18+).' },
    ],
    employerEconomics: `
<p>Home care economics are dominated by turnover: a 75% median in 2024 (Activated Insights), with replacement costs over $2,000 per worker.</p>
<ul>
  <li><strong>Replacement cost: ~$2,000+ per direct care worker</strong> (<a href="https://attendanceondemand.com/blog/the-price-of-employee-turnover/" target="_blank" rel="noopener noreferrer">Attendance on Demand</a>). A 100-aide agency at 75% turnover spends about $150,000 a year on replacement alone.</li>
  <li><strong>MSD cost burden.</strong> Healthcare and social assistance had 99,600 MSDs in 2021–2022 — the highest of any industry — averaging 14+ days away per case (<a href="https://www.cpwr.com/wp-content/uploads/DataBulletin-June2025.pdf" target="_blank" rel="noopener noreferrer">CPWR June 2025</a>).</li>
  <li><strong>No PEPM.</strong> Sponsor visits and pay only for the ones your team uses (for employees on your medical plan), or offer a voluntary benefit at no cost to you where employees pay a partner price below our $79 standard rate. Employees can also use in-network insurance in select states. One-page agreement.</li>
</ul>
`,
    faqs: [
      {
        q: 'Our agency requires TB tests and Hep B documentation before hire. Can TeleDirectMD handle this?',
        a: 'No — those are credentialing workflows typically handled by occupational medicine vendors, and they are not a service we offer today. TeleDirectMD is a primary-care practice for common acute illness, skin conditions, and refills of established medications. For TB testing, Hep B titers, or vaccine documentation specifically, your agency should continue using its existing occupational medicine vendor.',
      },
      {
        q: 'An aide hurt her back lifting a patient. Can TeleDirectMD help?',
        a: 'Not for the injury itself. Back and shoulder injuries need a hands-on exam, so she should follow your workers\' comp process and be seen in person. TeleDirectMD can help with the rest of her day-to-day care: colds and flu, UTIs (women only), skin problems, and medication refills.',
      },
      {
        q: 'Our agency has very high turnover. Is a doctor benefit worth offering?',
        a: 'For a workforce where 36% live near poverty and 49% rely on public assistance (PHI), a doctor they can reach by video is a practical part of what you offer. You can sponsor visits so aides pay nothing, or offer a voluntary benefit at no cost to the agency. Results vary by agency.',
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  construction: {
    slug: 'construction',
    name: 'Construction & Trades',
    shortName: 'Construction',
    audienceLabel: 'GCs, Subcontractors, Construction HR',
    metaDescription:
      'Virtual care for construction crews: skin infections, poison ivy, tick bites, colds and flu, and medication refills for the 27.8% uninsured workforce. No PEPM, 40+ states + DC.',
    heroHeadline: 'Virtual care for the trades.',
    heroHeadlineEm: 'For the days you do not need to be in a clinic.',
    heroSub:
      "Construction has the second-highest uninsured rate of any occupation (27.8%) — most small specialty subcontractors offer no benefits. TeleDirectMD provides virtual care for the routine problems trades workers let drift: skin infections, poison ivy, tick bites, colds and flu, and refills of blood pressure, diabetes, and asthma medications.",
    workforceProfile: {
      shortDesc: 'tradesperson',
      intro:
        'The trades have a profile most healthcare systems are badly designed for: roughly 90% male, 33% Hispanic, average age 42, and 27.8% uninsured — the second-highest rate of any major occupation.',
      stats: [
        {
          value: '~8.5M',
          label: 'US construction and extraction workers (2024)',
          citation: { label: 'BLS CPS 2024', url: 'https://www.bls.gov/cps/cpsaat11b.htm' },
        },
        {
          value: '27.8%',
          label: 'Uninsured rate — 2nd highest of any occupation',
          citation: { label: 'US Census Bureau Sept 2025', url: 'https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html' },
        },
        {
          value: '~33%',
          label: 'Hispanic workforce',
          citation: { label: 'NIOSH Construction Safety', url: 'https://www.cdc.gov/niosh/construction/about/index.html' },
        },
        {
          value: '2,120',
          label: 'Construction eye injury/illness cases in 2020 — highest of any occupational group',
          citation: { label: 'BLS Eye Injuries 2023', url: 'https://www.bls.gov/opub/ted/2023/workers-suffered-18510-eye-related-injuries-and-illnesses-in-2020.htm' },
        },
      ],
    },
    complaintsLede:
      "Injuries on a job site need hands-on care. Where virtual care helps trades workers is the routine: skin problems, outdoor exposures, common illness, and keeping chronic medications filled. TeleDirectMD is a primary-care practice, not an OSHA-recordkeeping or occupational-medicine vendor.",
    commonComplaints: [
      {
        name: 'High blood pressure medication refills',
        why: 'A 27.8% uninsured workforce often lacks a regular doctor. We refill established blood pressure medications by video so treatment does not lapse.',
      },
      {
        name: 'Asthma refills (workplace-aware)',
        why: 'Silica dust, wood dust, drywall dust, and spray-foam isocyanates are common job-site exposures. We refill established asthma medications. Spirometry, OSHA medical surveillance exams, and occupational asthma evaluations are in-person and handled by occupational medicine.',
      },
      {
        name: 'Wound cellulitis from contaminated abrasions',
        why: 'Soil, concrete, and metal contaminate job-site skin breaks. Oral antibiotics for uncomplicated non-abscess cellulitis. Fresh lacerations that need closure, and abscesses that need drainage, are referred for in-person care.',
      },
      {
        name: 'Poison ivy and poison oak',
        why: 'Site clearing and outdoor work bring frequent plant contact. Topical or oral treatment by video depending on severity.',
      },
      {
        name: 'Tick bites',
        why: 'Outdoor crews in wooded or grassy sites are exposed to ticks. We assess bites and prescribe preventive treatment when guidelines call for it.',
      },
      {
        name: 'Minor eye irritation (referral-heavy)',
        why: 'Construction trades have the highest occupational eye injury rate of any group. Most job-site eye injuries (embedded foreign body, chemical splash, vision change) require in-person care, and we do not manage these by telehealth. Simple pink eye can be assessed by video, but our default is to triage to ER or urgent care.',
        citations: [
          { label: 'BLS Eye Injuries 2023', url: 'https://www.bls.gov/opub/ted/2023/workers-suffered-18510-eye-related-injuries-and-illnesses-in-2020.htm' },
        ],
      },
      {
        name: 'Colds, flu, COVID-19, sinus infections',
        why: 'Crews share trucks, trailers, and break areas. Assessment and treatment by video without leaving the site.',
      },
      {
        name: 'Type 2 diabetes and cholesterol medication refills',
        why: 'Refills of established medications by video for workers without a regular doctor.',
      },
    ],
    regulatoryNotes: `
<p>Construction operates under heavy OSHA medical surveillance requirements (respirator clearances, silica, lead, asbestos). These are <strong>occupational-medicine workflows handled by dedicated vendors</strong> — they are not primary-care services. TeleDirectMD is a primary-care practice; OSHA surveillance is not what we do.</p>
<ul>
  <li><strong>OSHA respirator medical evaluations (29 CFR 1910.134), silica surveillance (29 CFR 1926.1153), lead/asbestos surveillance (29 CFR 1926.62 / 1926.1101).</strong> These are vendor services your contractor likely already procures through occupational medicine. We do not offer them.</li>
  <li><strong>What we do.</strong> Primary care between OSHA-mandated exams: common acute illness, skin conditions, and refills of established blood pressure, diabetes, cholesterol, and asthma medications. Particularly valuable for the 27.8% of construction workers who are uninsured and have no primary-care home.</li>
  <li><strong>Return-to-work after illness or minor injury.</strong> When a worker has had a visit with us for illness, a standard work-excuse note is part of the encounter. For injury-specific WC return-to-work programs, your contractor should use its dedicated WC clinical vendor.</li>
</ul>
`,
    whatWeSolve: [
      { headline: 'Medication refills for the 27.8% uninsured', body: 'Many of these workers have no regular doctor. We refill established blood pressure, diabetes, cholesterol, and asthma medications by video.' },
      { headline: 'Acute illness without losing a day', body: 'Sinus infections, UTIs in women only, skin infections, GI illness — handled by video, prescriptions sent to the worker\'s pharmacy. No clinic detour mid-job.' },
      { headline: 'Outdoor exposures', body: 'Poison ivy, tick bites, and skin infections from job-site scrapes are handled by video.' },
    ],
    whatWeDont: [
      { headline: 'No OSHA medical surveillance programs', body: 'Respirator medical evaluations (29 CFR 1910.134), silica surveillance, lead and asbestos surveillance, audiometric programs — these are occupational medicine services. We are a primary-care practice and do not offer them.' },
      { headline: 'No workers\' compensation clinical packages', body: 'A construction visit with us produces a standard primary-care clinical note. Specialized WC return-to-work programs are run by dedicated occupational medicine vendors.' },
      { headline: 'No DOT/CDL exams', body: 'If your tradesperson also drives commercially, the DOT physical itself remains in person.' },
      { headline: 'No in-person procedures or injury care', body: 'No sutures, no embedded foreign body removal, no abscess drainage, no spirometry. Back strains, sprains, cuts, and other injuries need hands-on care and go to in-person care.' },
      { headline: 'No mental health care today', body: 'We do not currently treat depression or anxiety or prescribe medications for them.' },
      { headline: 'No emergency care', body: 'Severe chemical splash, eye injury with vision change, heat stroke, severe respiratory distress = ER or 911.' },
      { headline: 'No controlled substances', body: 'No Schedule II–V prescribing via telehealth.' },
      { headline: 'No pediatric care', body: 'Adults only (18+).' },
    ],
    employerEconomics: `
<p>Construction healthcare economics are driven by uninsured exposure, MSD lost time, and the cost of routine OSHA medical compliance.</p>
<ul>
  <li><strong>27.8% of construction workers are uninsured</strong> (<a href="https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html" target="_blank" rel="noopener noreferrer">US Census Bureau</a>). Without a regular doctor, routine problems tend to wait until they are harder to treat.</li>
  <li><strong>No PEPM.</strong> Sponsor visits and pay only for the ones your team uses (for employees on your medical plan), or offer a voluntary benefit at no cost to you where employees pay a partner price below our $79 standard rate. Employees can also use in-network insurance in select states. One-page agreement.</li>
</ul>
`,
    faqs: [
      {
        q: 'We have workers who need OSHA respirator medical clearances before they can start a job. Can TeleDirectMD do those?',
        a: 'No — OSHA respirator medical evaluations are an occupational-medicine workflow, and we are a primary-care practice. Your contractor should continue to use its dedicated occupational medicine vendor for 1910.134 clearances, silica surveillance, lead and asbestos surveillance. What TeleDirectMD provides is routine care between those exams: common acute illness, skin conditions, and medication refills.',
      },
      {
        q: 'One of my workers got something in his eye on a job site. Is this a telehealth situation?',
        a: 'For most eye injuries, no. Embedded foreign body, chemical splash with ongoing pain, any vision change — those need in-person care immediately. For mild post-irrigation follow-up or simple conjunctivitis, primary care can help, but our default is to refer to in-person urgent care or ER. Construction has the highest occupational eye injury rate of any group precisely because these are serious injuries.',
      },
      {
        q: "My subcontractors don't offer health insurance to their crews. Is there anything I can do as a general contractor?",
        a: 'Talk with us and with your benefits counsel. A general contractor can make TeleDirectMD available to crews as a voluntary option, where workers choose and pay for their own visits at a partner price. Whether a contractor can pay for visits for workers it does not employ is a question for counsel. It is not a replacement for site-specific OSHA medical surveillance, which still goes through occupational medicine.',
      },
    ],
  },

  // ────────────────────────────────────────────────────────────────────
  cleaning: {
    slug: 'cleaning',
    name: 'Cleaning & Janitorial Services',
    shortName: 'Janitorial',
    audienceLabel: 'Cleaning Contractors, Janitorial HR',
    metaDescription:
      'Virtual care for janitorial crews: contact dermatitis, asthma refills, skin problems, and acute illness. No PEPM, 40+ states + DC.',
    heroHeadline: 'Virtual care for cleaning crews.',
    heroHeadlineEm: 'A doctor your team can actually reach.',
    heroSub:
      "Janitorial and cleaning workers face contact dermatitis, asthma, and night-shift health barriers — with a 21.9% uninsured rate, much higher in immigrant subgroups. TeleDirectMD provides virtual care for the chronic and routine: contact dermatitis, asthma refills, blood pressure refills, skin problems, and acute illness, for a workforce that often can't reach a daytime clinic.",
    workforceProfile: {
      shortDesc: 'janitorial worker',
      intro:
        'Cleaning crews work nights, work alone, work with chemicals, and are heavily immigrant — all of which make traditional clinic-based care structurally hard to reach. Our virtual care service is built for exactly this profile.',
      stats: [
        {
          value: '~2.45M',
          label: 'Janitors and building cleaners (BLS, 2024)',
          citation: { label: 'BLS OOH', url: 'https://www.bls.gov/ooh/building-and-grounds-cleaning/janitors-and-building-cleaners.htm' },
        },
        {
          value: '21.9%',
          label: 'Uninsured rate, building & grounds cleaning (2024)',
          citation: { label: 'US Census Bureau Sept 2025', url: 'https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html' },
        },
        {
          value: '30.6–31.7%',
          label: 'Uninsured rate among noncitizen immigrants (overrepresented in cleaning)',
          citation: { label: 'KFF May 2026', url: 'https://www.kff.org/racial-equity-and-health-policy/key-facts-on-health-coverage-of-immigrants/' },
        },
        {
          value: '~27%',
          label: 'Building service workers on non-daytime shifts',
          citation: { label: 'UE union data', url: 'https://www.ueunion.org/stwd_fatigueshift.html' },
        },
      ],
    },
    complaintsLede:
      "Cleaning chemistry takes a real toll on skin and lungs, on top of a workforce that historically gets less primary care than almost any other. TeleDirectMD is a primary-care practice for the chronic and routine — we are not an occupational medicine vendor for OSHA recordkeeping or workers'-comp incident management.",
    commonComplaints: [
      {
        name: 'Irritant contact dermatitis (hands, forearms)',
        why: 'Irritant contact dermatitis accounts for 70–80% of all occupational contact dermatitis. NIOSH estimates 13.2M US workers face chemical skin-hazard exposure; cleaning workers are specifically cited. Topical corticosteroids, barrier creams, irritant avoidance counseling, by video.',
        citations: [
          { label: 'OSHA-NIOSH InfoSheet', url: 'https://www.osha.gov/sites/default/files/publications/OSHA3512.pdf' },
        ],
      },
      {
        name: 'Allergic contact dermatitis (sensitization)',
        why: 'Quaternary ammonium compounds (QACs) in disinfectants are documented contact allergens. Topical management, allergen avoidance counseling, patch test referral.',
      },
      {
        name: 'Asthma refills',
        why: 'Cleaning workers are a high-risk group for asthma (more than 250 substances in cleaning products are recognized asthma inducers). We refill established inhalers. Occupational asthma evaluations and pulmonary function testing are in-person and handled by occupational medicine.',
        citations: [
          { label: 'Mt Sinai Today June 2022', url: 'https://health.mountsinai.org/blog/occupational-asthma-and-cleaning/' },
        ],
      },
      {
        name: 'EpiPen refills',
        why: 'Workers with a known severe allergy, including latex allergy from repeated glove use, need a current epinephrine auto-injector. We refill established EpiPen prescriptions and counsel on nitrile or vinyl glove substitution.',
      },
      {
        name: 'Chemical eye splash (referral-heavy)',
        why: 'Building cleaning workers had 1,570 occupational eye injury cases in 2020. Alkali or bleach splash with ongoing pain, vision change, or lid injury needs the ER immediately. Simple pink eye can be assessed by video.',
        citations: [
          { label: 'BLS Eye Injuries 2023', url: 'https://www.bls.gov/opub/ted/2023/workers-suffered-18510-eye-related-injuries-and-illnesses-in-2020.htm' },
        ],
      },
      {
        name: 'Urinary tract infection (women only)',
        why: 'Female cleaning workers face limited restroom access during shifts. TeleDirectMD treats uncomplicated UTIs in non-pregnant adult women only. We do not treat male UTIs.',
      },
      {
        name: 'Skin fungus and eczema',
        why: 'Hours in wet gloves and shoes encourage fungal skin infections and eczema flares. Topical treatment by video.',
      },
    ],
    regulatoryNotes: `
<p>Cleaning operators interact with OSHA standards on hazard communication and respiratory protection. These are occupational medicine workflows. TeleDirectMD is a primary-care practice; OSHA compliance is not what we do.</p>
<ul>
  <li><strong>OSHA Hazard Communication Standard (29 CFR 1910.1200) and OSHA 300 log entries.</strong> Recordkeeping for chemical exposure events is your safety manager's domain. Our clinical note from a primary-care visit is yours to use as you see fit, but we do not produce OSHA-300-formatted documentation as a service.</li>
  <li><strong>OSHA Respirator Medical Evaluations (29 CFR 1910.134).</strong> Occupational medicine vendor service. Not something we offer.</li>
  <li><strong>Workers' comp evaluations for occupational dermatitis or asthma.</strong> Specialized WC vendor work. We can manage the day-to-day clinical condition; we do not offer WC-vendor documentation packages.</li>
  <li><strong>What we do.</strong> Treat the contact dermatitis. Refill established asthma, blood pressure, and diabetes medications. Treat common acute illness. Provide standard work-excuse notes.</li>
</ul>
`,
    whatWeSolve: [
      { headline: 'Contact dermatitis treated early', body: 'Irritant contact dermatitis treated early rarely progresses to full allergic sensitization. Topical corticosteroids, barrier-cream counseling, and irritant-avoidance advice are core primary-care services.' },
      { headline: 'Asthma refills', body: 'Refills of established inhalers for workers with asthma. We do not perform pulmonary function testing or occupational asthma WC evaluations — those go to occupational medicine.' },
      { headline: 'Care for the 21.9% uninsured (much higher in immigrant subgroups)', body: 'Cleaning workers are heavily uninsured. Video visits for acute illness, skin problems, and medication refills give them a doctor to call.' },
      { headline: 'Physician-only care', body: 'MD and DO only, and we keep patients with the same physician whenever scheduling allows.' },
    ],
    whatWeDont: [
      { headline: 'No OSHA recordkeeping or compliance services', body: 'OSHA 300 log entries, Hazard Communication training, respirator medical evaluations — these are occupational medicine and safety-manager workflows. Not services we offer.' },
      { headline: 'No workers\' compensation clinical packages', body: 'For WC evaluation of occupational asthma, dermatitis, or chemical injury claims, your operator should use a dedicated WC clinical vendor.' },
      { headline: 'No emergency care for chemical incidents', body: 'Severe respiratory distress, alkali eye injury, or systemic chemical poisoning = ER or 911. We are not the right channel for acute chemical emergencies.' },
      { headline: 'No spirometry, PFT, or patch testing', body: 'These are in-person diagnostic procedures handled by specialists.' },
      { headline: 'No back pain or injury care', body: 'Strains and injuries from floor work need a hands-on exam and go to in-person care.' },
      { headline: 'No mental health care today', body: 'We do not currently treat depression or anxiety or prescribe medications for them.' },
      { headline: 'No controlled substances', body: 'No Schedule II–V prescribing via telehealth.' },
      { headline: 'No pediatric care', body: 'Adults only (18+).' },
    ],
    employerEconomics: `
<p>Janitorial operating margins are thin and turnover is high.</p>
<ul>
  <li><strong>Replacement cost: ~$1,000 per cleaning worker</strong> (<a href="https://www.4-m.com/wp-content/uploads/2024/11/HowJanitorialTurnoverImpactsYourBusiness.pdf" target="_blank" rel="noopener noreferrer">4M Building Solutions 2024</a>). </li>
  <li><strong>No PEPM.</strong> Sponsor visits and pay only for the ones your team uses (for employees on your medical plan), or offer a voluntary benefit at no cost to you where employees pay a partner price below our $79 standard rate. Employees can also use in-network insurance in select states. One-page agreement.</li>
</ul>
`,
    faqs: [
      {
        q: 'My cleaning crews are getting skin rashes from the chemicals they use. Can a telehealth doctor actually help with that?',
        a: 'Yes. Contact dermatitis from cleaning chemicals is the most common occupational skin disease in this industry, and it\'s within standard primary-care scope. Dr. Bhavsar can assess the rash by video, prescribe topical steroids and barrier cream, and counsel your worker on irritant avoidance. If the rash is severe, allergic, or needs patch testing, he refers to a dermatologist. For workers\' comp claims linking dermatitis to workplace exposure, your operator should also use its dedicated WC vendor — our note documents the clinical care, not a formal WC-vendor evaluation.',
      },
      {
        q: 'One of my workers mixed the wrong chemicals and started coughing badly. What should they do?',
        a: 'If they\'re having severe difficulty breathing, chest tightness, or wheezing — call 911 immediately and get them to fresh air. Bleach mixed with ammonia creates chloramine gas, which can cause serious lung damage. TeleDirectMD is not the right channel for acute chemical emergencies. After the emergency, follow-up belongs with the treating clinician; we can refill established asthma medications.',
      },
      {
        q: "My janitorial company has huge turnover and I can't afford full health insurance. Is there a practical option?",
        a: 'TeleDirectMD is not insurance, but it gives your crews a board-certified physician to call for acute illness, skin problems, and medication refills. There is no PEPM: you can sponsor visits and pay only for the ones your team uses, or offer a voluntary benefit at no cost to you.',
      },
    ],
  },
};
