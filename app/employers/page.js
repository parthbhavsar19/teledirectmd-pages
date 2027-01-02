import { employersCSS } from './employers-styles';
import IndustryTabs from './IndustryTabs';
import LeadFormEmbed from './LeadFormEmbed';

export const metadata = {
  title: 'Telehealth for Employers | Pay Per Visit, No PEPM | TeleDirectMD',
  description:
    "Physician-only virtual care for your team. Sponsor visits and pay only for the ones your team uses, or offer a voluntary benefit at no cost to you. No PEPM. 40+ states + DC, in-network in select states.",
  alternates: { canonical: 'https://teledirectmd.com/employers' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  authors: [{ name: 'Parth Bhavsar, MD' }],
  openGraph: {
    type: 'website',
    siteName: 'TeleDirectMD',
    locale: 'en_US',
    title: 'Telehealth for Employers | Pay Per Visit, No PEPM | TeleDirectMD',
    description:
      'Real doctor visits for your team. Pay per visit, or offer a voluntary benefit at no cost to you. Physician-only. 40+ states + DC.',
    url: 'https://teledirectmd.com/employers',
    images: ['https://teledirectmd.com/og-employers.jpg'],
  },
  twitter: {
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
    card: 'summary_large_image',
    title: 'Telehealth for Employers | Pay Per Visit, No PEPM | TeleDirectMD',
    description: 'Real doctor visits for your team. Pay per visit, or nothing at all.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://teledirectmd.com/employers#breadcrumbs',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://teledirectmd.com/' },
        { '@type': 'ListItem', position: 2, name: 'For Employers', item: 'https://teledirectmd.com/employers/' },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://teledirectmd.com/employers#webpage',
      url: 'https://teledirectmd.com/employers/',
      name: 'Telehealth for Employers | Pay Per Visit, No PEPM | TeleDirectMD',
      description:
        "Physician-only virtual care for employers. Employer-sponsored visits billed per completed visit, or a voluntary benefit at no employer cost. In-network in select states. 40+ states + DC.",
      inLanguage: 'en-US',
      breadcrumb: { '@id': 'https://teledirectmd.com/employers#breadcrumbs' },
      isPartOf: { '@id': 'https://teledirectmd.com/#website' },
      about: { '@id': 'https://teledirectmd.com/#organization' },
      primaryImageOfPage: 'https://teledirectmd.com/og-employers.jpg',
      // Speakable hint for voice-first AI assistants (Google Assistant, Alexa, Siri).
      // Marks the hero summary and FAQ block as voice-extractable.
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.tdmd-emp-hero-sub', '.tdmd-emp-faq dt', '.tdmd-emp-faq dd'],
      },
    },
    {
      // Founder/physician entity — high-authority signal for AI engines.
      // sameAs links connect this entity to its press, review, and licensure profiles.
      '@type': 'Physician',
      '@id': 'https://teledirectmd.com/about/#physician',
      name: 'Parth Bhavsar, MD',
      honorificSuffix: 'MD',
      jobTitle: 'Board-Certified Family Medicine Physician, Founder',
      medicalSpecialty: 'https://schema.org/FamilyPractice',
      identifier: { '@type': 'PropertyValue', propertyID: 'NPI', value: '1104323203' },
      worksFor: { '@id': 'https://teledirectmd.com/#organization' },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'University of Mississippi Medical Center',
        url: 'https://www.umc.edu/',
      },
      memberOf: { '@type': 'Organization', name: 'American Board of Family Medicine' },
      knowsLanguage: ['English', 'Hindi', 'Gujarati', 'Urdu'],
      areaServed: ['Alabama', 'Alaska', 'Arizona', 'California', 'Connecticut', 'Washington, D.C.', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Indiana', 'Iowa', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Pennsylvania', 'South Carolina', 'Tennessee', 'Texas', 'Utah', 'Virginia', 'Vermont', 'Washington', 'West Virginia', 'Wyoming'],
      image: 'https://teledirectmd.com/images/dr-parth-bhavsar.jpg',
      url: 'https://teledirectmd.com/about',
      sameAs: [
        'https://npiregistry.cms.hhs.gov/provider-view/1104323203',
        'https://www.healthgrades.com/physician/dr-parth-bhavsar',
        'https://www.zocdoc.com/doctor/parth-bhavsar-md-652258',
      ],
    },
    {
      // Organization with comprehensive sameAs links to all press coverage and
      // review platforms — this is the strongest AI-citation authority signal.
      '@type': ['Organization', 'MedicalBusiness'],
      '@id': 'https://teledirectmd.com/#organization',
      name: 'TeleDirectMD',
      legalName: 'TeleDirectMD',
      url: 'https://teledirectmd.com',
      logo: 'https://teledirectmd.com/logo.webp',
      description: 'Physician-led virtual care platform offering same-day video visits with a board-certified family medicine MD across 40+ states plus DC. Physician roster currently expanding.',
      founder: { '@id': 'https://teledirectmd.com/about/#physician' },
      foundingDate: '2024',
      areaServed: 'United States',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-678-956-1855',
        email: 'contact@teledirectmd.com',
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
      medicalSpecialty: 'https://schema.org/FamilyPractice',
      // Verified press mentions — anchors the entity in known-authority publishers
      // so LLMs can confirm citation legitimacy.
      sameAs: [
        'https://time.com/7331761/cold-shower-benefits-health/',
        'https://www.newsweek.com/woman-drinks-matcha-every-week-shock-ends-hospital-2127630',
        'https://www.foxnews.com/food-drink/bananas-may-sabotaging-your-smoothies-superpowers-scientists-warn',
        'https://www.gq-magazine.co.uk/article/9-best-watches-for-monitoring-your-health-according-to-experts',
        'https://parade.com/health/health-benefits-of-walnuts',
        'https://health.usnews.com/wellness/articles/should-i-use-collagen-supplements',
        'https://nypost.com/2025/11/01/lifestyle/bananas-may-be-making-your-smoothies-less-effective-scientists-say/',
        'https://www.healthline.com/health-news/amy-sedaris-talks-brain-health',
        'https://www.healthgrades.com/physician/dr-parth-bhavsar',
        'https://www.zocdoc.com/doctor/parth-bhavsar-md-652258',
        'https://www.google.com/maps/place/TeleDirectMD',
      ],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'LegitScript Certified Telehealth Provider' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'HIPAA-Compliant Platform' },
      ],
      // Insurance networks the practice participates in — answers "is TeleDirectMD
      // in-network with [X]?" verbatim from schema.
      memberOf: [
        { '@type': 'Organization', name: 'Aetna Provider Network' },
        { '@type': 'Organization', name: 'Blue Cross Blue Shield Provider Network' },
        { '@type': 'Organization', name: 'UnitedHealthcare Provider Network' },
        { '@type': 'Organization', name: 'Curative Provider Network' },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://teledirectmd.com/employers#service',
      serviceType: 'Employee Telehealth Benefit',
      provider: { '@id': 'https://teledirectmd.com/#organization' },
      description:
        'Physician-only direct-pay virtual care for employers. Two options: employer-sponsored visits, billed to the employer per completed visit with no PEPM, for employees on the employer medical plan; or a voluntary benefit at no employer cost, where employees pay a partner visit price below the $79 standard rate. Employees can also use in-network insurance in select states. Adult patients 18+. 40+ states plus DC.',
      audience: { '@type': 'BusinessAudience', audienceType: 'Small and mid-market employers' },
      offers: {
        '@type': 'Offer',
        eligibleCustomerType: 'https://schema.org/Business',
        description: 'Employer-sponsored visits billed per completed visit (no PEPM), or a voluntary benefit at no employer cost. Standard visit price $79.',
      },
      areaServed: 'United States',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://teledirectmd.com/employers#faq',
      // Hint to voice assistants that the FAQ block is voice-extractable.
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.tdmd-emp-faq'] },
      mainEntity: [
        { '@type': 'Question', name: 'What does it cost the business?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the option you choose. Employer-sponsored visits: you pay a set partner price for each completed visit, invoiced monthly, and your employees pay nothing. Voluntary benefit: you pay nothing and employees pay a partner price below our $79 standard rate. No PEPM, no implementation fee, no minimum.' } },
        { '@type': 'Question', name: 'How does TeleDirectMD get paid?', acceptedAnswer: { '@type': 'Answer', text: 'Only from completed visits: billed to you under the sponsored option, paid by the employee under the voluntary option, or billed to in-network insurance in select states.' } },
        { '@type': 'Question', name: 'What about my employees\' kids or dependents?', acceptedAnswer: { '@type': 'Answer', text: 'Adults only today (18 and up). We plan to add pediatric care for ages 5 and up within the next 6 months.' } },
        { '@type': 'Question', name: 'Do you prescribe controlled substances?', acceptedAnswer: { '@type': 'Answer', text: 'No. TeleDirectMD does not prescribe controlled substances via telehealth — no stimulants, benzodiazepines, or opioids. This is a deliberate clinical-safety decision.' } },
        { '@type': 'Question', name: 'We already have Teladoc through our carrier. Why add this?', acceptedAnswer: { '@type': 'Answer', text: 'Carrier telehealth often goes unused: Mercer surveys from 2016 to 2021 found 7 to 18 percent of eligible employees used employer telemedicine. TeleDirectMD is a supplement, not a replacement: physician-only care, the same physician whenever scheduling allows, and in-network billing in select states.' } },
        { '@type': 'Question', name: 'How fast can my team get a visit?', acceptedAnswer: { '@type': 'Answer', text: 'Same-day or next-day video visits on most weekdays. Current openings are shown on our booking page.' } },
        { '@type': 'Question', name: 'What states do you cover?', acceptedAnswer: { '@type': 'Answer', text: 'Dr. Bhavsar is licensed in 40+ states plus the District of Columbia. Visits are temporarily paused in Arkansas, Colorado, Illinois, New Jersey, and South Dakota. We do not currently serve Kansas, Massachusetts, New Mexico, Oregon, Rhode Island, or Wisconsin. We plan to expand to all 50 states within the next 6 months.' } },
        { '@type': 'Question', name: 'Can our employees use HSA or FSA dollars?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. A TeleDirectMD telehealth visit is an IRS-qualified medical expense.' } },
        { '@type': 'Question', name: 'Can we reimburse employees through ICHRA or QSEHRA?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. TeleDirectMD visits are HRA-eligible. Consult your benefits counsel on plan-design specifics.' } },
        { '@type': 'Question', name: 'Is this an ERISA-regulated health plan?', acceptedAnswer: { '@type': 'Answer', text: 'Under the voluntary option, the employer pays nothing, sets no terms and runs no enrollment; employees choose and pay for their own visits. Employer-sponsored visits are offered to employees enrolled in your medical plan. Talk to your benefits counsel about how either option fits your plan. This is general information, not legal advice.' } },
        { '@type': 'Question', name: 'What\'s the contract length?', acceptedAnswer: { '@type': 'Answer', text: 'Month-to-month. Terminate at-will, any time. The agreement is one page.' } },
      ],
    },
  ],
};

export default function EmployersPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: employersCSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="tdmd-emp">

        {/* ============ HERO ============ */}
        <section className="tdmd-emp-hero">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-hero-grid">
              <div>
                <span className="tdmd-emp-eyebrow">For Employers · Brokers · HR Teams</span>
                <h1>Real doctor visits for your team. <em>Pay per visit, or nothing at all.</em></h1>
                <p className="tdmd-emp-hero-sub">
                  TeleDirectMD is physician-only virtual care (MD and DO only) in 40+ states + DC. Sponsor visits and pay only for the ones your team uses, or offer a voluntary benefit at no cost to you. Employees can also use in-network insurance in select states. You sign one page and you're live in about a week. Over the next 6 months we plan to expand to all 50 states, add pediatric care, and add physicians for extended and overnight hours.
                </p>
                <div className="tdmd-emp-ctas">
                  <a href="#form" className="tdmd-emp-btn tdmd-emp-btn--primary">Book a 15-Minute Discovery Call</a>
                </div>
              </div>
              <aside className="tdmd-emp-pricecard" aria-label="Pricing snapshot">
                <div className="tdmd-emp-priceblock">
                  <div className="tdmd-emp-pricelabel">Employer-sponsored</div>
                  <div className="tdmd-emp-priceamount" style={{ fontSize: '1.4rem' }}>Per visit</div>
                  <div className="tdmd-emp-pricedetail">You pay a set partner price for each completed visit, invoiced monthly. Your employees pay $0. No PEPM, no minimum. For employees on your medical plan.</div>
                </div>
                <div className="tdmd-emp-priceblock">
                  <div className="tdmd-emp-pricelabel">Voluntary benefit</div>
                  <div className="tdmd-emp-priceamount">$0</div>
                  <div className="tdmd-emp-pricedetail">You pay nothing. Employees pay a partner visit price below our $79 standard rate. HSA/FSA eligible.</div>
                </div>
                <div className="tdmd-emp-priceblock">
                  <div className="tdmd-emp-pricelabel">Or use insurance</div>
                  <div className="tdmd-emp-priceamount" style={{ fontSize: '1.4rem' }}>In-Network</div>
                  <div className="tdmd-emp-pricedetail">Aetna · BCBS affiliates · UnitedHealthcare · Curative commercial plans (select states)</div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ============ TRUST STRIP ============ */}
        <div className="tdmd-emp-trust">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-trust-row">
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>Licensed in 40+ states + DC</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>Board-Certified Family Medicine</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>In-Network in Select States</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-stars" aria-hidden="true">★★★★★</span>5.0 · 125 Verified Reviews</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>LegitScript · HIPAA-Compliant</div>
            </div>
          </div>
        </div>

        {/* ============ PRESS ============ */}
        <div className="tdmd-emp-press">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-press-label">As featured in</div>
            <div className="tdmd-emp-press-row">
              <img src="/logos/media/time.png" alt="TIME" width="280" height="86" loading="lazy" />
              <img src="/logos/media/newsweek.png" alt="Newsweek" width="388" height="62" loading="lazy" />
              <img src="/logos/media/huffpost.png" alt="HuffPost" width="408" height="59" loading="lazy" />
              <img src="/logos/media/fox.png" alt="FOX News Digital" width="116" height="115" loading="lazy" />
              <img src="/logos/media/gq.png" alt="British GQ" width="219" height="110" loading="lazy" />
              <img src="/logos/media/parade.png" alt="Parade" width="324" height="74" loading="lazy" />
              <img src="/logos/media/usnews.png" alt="U.S. News & World Report" width="330" height="73" loading="lazy" />
              <img src="/logos/media/nypost.png" alt="New York Post" width="109" height="115" loading="lazy" />
            </div>
          </div>
        </div>

        {/* ============ PROBLEM ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--teal">
          <div className="tdmd-emp-narrow" style={{ textAlign: 'center' }}>
            <span className="tdmd-emp-eyebrow">The reality</span>
            <h2 style={{ color: '#ffffff' }}>Your team needs a doctor. They can't get one.</h2>
            <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.0625rem' }}>
              Your employees skip urgent care, the ER and the doctor entirely, because they can't take half a day off to see one. In 2024, 22% of food preparation and serving workers and 27.8% of construction workers had no health insurance (<a href="https://www.census.gov/library/stories/2025/09/health-coverage-by-occupation.html" rel="noopener" target="_blank" style={{ color: '#ffffff' }}>US Census Bureau</a>).
            </p>
            <p style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.0625rem', marginTop: '1.5rem' }}>
              We make a physician easy to reach, on a budget you choose.
            </p>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section className="tdmd-emp-section" id="how">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">How it works</span>
              <h2>Three steps. Live in about a week.</h2>
              <p style={{ color: 'var(--tdmd-muted)', fontSize: '1.0625rem' }}>No PEPM. No eligibility file. No claims plumbing to build.</p>
            </div>
            <div className="tdmd-emp-steps">
              <div className="tdmd-emp-step">
                <h3>You sign one page.</h3>
                <p>A one-page partnership agreement. Choose employer-sponsored visits, a voluntary benefit, or both. Month-to-month, terminate any time.</p>
              </div>
              <div className="tdmd-emp-step">
                <h3>Your team gets a code.</h3>
                <p>Each business receives a unique enrollment code. Employees book on TeleDirectMD and see a board-certified physician by video. Sponsored visits are invoiced to you monthly; voluntary visits are paid by the employee at the partner price or billed to in-network insurance.</p>
              </div>
              <div className="tdmd-emp-step">
                <h3>Visits count toward their deductible.</h3>
                <p>When an employee's plan is in-network with us in their state, we bill it directly and the visit counts toward the deductible like any other doctor's appointment.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ VALUE CARDS ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Why teams choose us</span>
              <h2>Built differently than carrier-bundled telehealth</h2>
            </div>
            <div className="tdmd-emp-vcards">
              <div className="tdmd-emp-vcard">
                <h3>Your people skip the ER</h3>
                <span className="tdmd-emp-bigstat">23%</span>
                <p>Lower cost per care episode for employees who used their health system's own video visits instead of in-person care, about $114 less per 7-day episode, in a Penn Medicine study of 2017 to 2019 data (<a href="https://doi.org/10.37765/ajmc.2023.89369" rel="noopener" target="_blank"><em>American Journal of Managed Care</em>, 2023</a>). TeleDirectMD visits are paid by you, by your employee, or in-network through commercial insurance.</p>
                <span className="tdmd-emp-caveat">Results vary by setting. Penn Medicine findings come from a health-system study; your outcomes may differ.</span>
              </div>
              <div className="tdmd-emp-vcard">
                <h3>You get a retention edge</h3>
                <span className="tdmd-emp-bigstat">75%</span>
                <p>Median caregiver turnover in home care in 2024 (<a href="https://activatedinsights.com/latest-news/activated-insights-releases-2025-benchmarking-report-unveiling-key-drivers-of-retention-and-revenue-in-home-based-care-industry/" rel="noopener" target="_blank">Activated Insights 2025 Benchmarking Report</a>). In hourly workforces, a doctor your team can actually reach is part of what you offer a new hire.</p>
              </div>
              <div className="tdmd-emp-vcard">
                <h3>Built to get used</h3>
                <span className="tdmd-emp-bigstat">7–18%</span>
                <p>Share of eligible employees who used employer telemedicine in Mercer surveys from 2016 to 2021 (<a href="https://www.mercer.com/en-us/insights/us-health-news/everyone-wants-telemedicine-so-why-arent-your-employees-using-it" rel="noopener" target="_blank">Mercer</a>). Use rises when the visit cost is low and people know the benefit exists. We're paid only on completed visits.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ INDUSTRY TABS ============ */}
        <section className="tdmd-emp-section">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Who we help</span>
              <h2>Built for businesses where employees can't take half a day off</h2>
            </div>
            <IndustryTabs />
          </div>
        </section>

        {/* ============ SCOPE ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Honest scope</span>
              <h2>What we treat — and what we don't</h2>
              <p style={{ color: 'var(--tdmd-muted)', fontSize: '1.0625rem' }}>Adult patients, 18+. We're upfront about what we don't do so your team gets the right care, not the wrong care faster.</p>
            </div>
            <div className="tdmd-emp-scope">
              <div className="tdmd-emp-scope-col tdmd-emp-scope-col--do">
                <h3>What we treat</h3>
                <ul className="tdmd-emp-scope-list">
                  <li>Urgent care: UTI (women only), sinus, cough, cold, allergies, strep, flu</li>
                  <li>Chronic refills: hypertension, asthma, hypothyroid, GERD, hyperlipidemia, type 2 diabetes (oral agents, current-dose insulin bridge refills)</li>
                  <li>Skin and dermatology, women's health, sexual health</li>
                  <li>Smoking cessation</li>
                  <li>Work excuse and return-to-work notes</li>
                  <li><a href="/what-we-treat/" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>See the full list of conditions we treat</a></li>
                </ul>
              </div>
              <div className="tdmd-emp-scope-col tdmd-emp-scope-col--dont">
                <h3>What we don't treat</h3>
                <ul className="tdmd-emp-scope-list">
                  <li>Children under 18 (pediatric care for ages 5+ planned within the next 6 months)</li>
                  <li>Controlled substances — no stimulants, benzos, opioids</li>
                  <li>Emergencies — we triage to ER</li>
                  <li>Mental health care, including anxiety and depression medication (not offered today)</li>
                  <li>Back pain, sprains, burns, and cuts that need a hands-on exam</li>
                  <li>Complex specialty care — we'll refer</li>
                  <li>FMCSA DOT physicals (requires in-person CME)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--teal">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Transparent pricing</span>
              <h2 style={{ color: '#ffffff' }}>Simple pricing. No PEPM.</h2>
              <p style={{ color: 'rgba(255,255,255,0.85)' }}>Our standard visit price is public: $79. Partner prices are quoted per partnership.</p>
            </div>
            <div className="tdmd-emp-pricing-table">
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Employer-sponsored visits</span>
                <span className="tdmd-emp-pvalue tdmd-emp-pvalue--accent">Partner price per completed visit, invoiced monthly. Employee pays $0.</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Voluntary benefit</span>
                <span className="tdmd-emp-pvalue tdmd-emp-pvalue--accent">$0 to you. Employee pays a partner price below $79.</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Or insurance (select states)</span>
                <span className="tdmd-emp-pvalue">In-network, counts toward deductible</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">PEPM or minimum</span>
                <span className="tdmd-emp-pvalue">None</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Implementation cost</span>
                <span className="tdmd-emp-pvalue">$0</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Contract length</span>
                <span className="tdmd-emp-pvalue">Month-to-month, terminate at-will</span>
              </div>
              <div className="tdmd-emp-pricerow">
                <span className="tdmd-emp-plabel">Hidden fees</span>
                <span className="tdmd-emp-pvalue">None</span>
              </div>
              <div className="tdmd-emp-pricing-math">
                Visits are HSA and FSA eligible. Ask us for partner pricing for your team.
              </div>
            </div>
          </div>
        </section>

        {/* ============ FOUNDER ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-founder">
              <div className="tdmd-emp-founder-img">
                <img src="/images/dr-parth-bhavsar.jpg" alt="Parth Bhavsar, MD — Board-Certified Family Medicine Physician" width="280" height="280" />
              </div>
              <div>
                <span className="tdmd-emp-eyebrow">Who's behind TeleDirectMD</span>
                <h2>A physician your team can get to know.</h2>
                <p className="tdmd-emp-founder-credential">
                  <strong style={{ color: 'var(--tdmd-navy)' }}>Parth Bhavsar, MD</strong> · Board-Certified Family Medicine<br />
                  Residency: University of Mississippi Medical Center, 2021 · NPI 1104323203
                </p>
                <p>
                  Many virtual care platforms route patients to whoever is available, often a nurse practitioner or physician assistant. TeleDirectMD is physician-only (MD and DO), and we keep patients with the same physician whenever scheduling allows. Dr. Bhavsar founded the practice and is licensed in 40+ states + DC; we're adding physicians to extend hours. <a href="/compare/teledirectmd-vs-teladoc/" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>See how we compare</a>.
                </p>
                <div className="tdmd-emp-founder-badges">
                  <span className="tdmd-emp-badge">LegitScript Certified</span>
                  <span className="tdmd-emp-badge">HIPAA-Compliant</span>
                  <span className="tdmd-emp-badge">NPI 1104323203</span>
                  <span className="tdmd-emp-badge">40+ States + DC</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ REVIEWS ============ */}
        <section className="tdmd-emp-section">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">5.0 ★ across 125 verified patient reviews</span>
              <h2>What patients say about Dr. Bhavsar</h2>
            </div>
            <div className="tdmd-emp-reviews-stats">
              <div className="tdmd-emp-review-stat"><div className="tdmd-emp-review-platform">Google</div><div className="tdmd-emp-review-rating">5.0 ★</div></div>
              <div className="tdmd-emp-review-stat"><div className="tdmd-emp-review-platform">ZocDoc</div><div className="tdmd-emp-review-rating">5.0 ★</div></div>
              <div className="tdmd-emp-review-stat"><div className="tdmd-emp-review-platform">WebMD</div><div className="tdmd-emp-review-rating">5.0 ★</div></div>
              <div className="tdmd-emp-review-stat"><div className="tdmd-emp-review-platform">Healthgrades</div><div className="tdmd-emp-review-rating">5.0 ★</div></div>
            </div>
            <div className="tdmd-emp-tests">
              <div className="tdmd-emp-test">
                <blockquote>"My visit with Dr. Bhavsar went well. He was on time and I didn't feel rushed. He took time to find out what my issue was, explained symptoms I had in great detail, and I understood my issue even better because of this."</blockquote>
                <cite>Verified Patient, WebMD</cite>
              </div>
              <div className="tdmd-emp-test">
                <blockquote>"He listened to my symptoms and immediately knew what I needed. After my visit I got my prescription and work excuse very fast and started to feel better within a few hours. 10/10."</blockquote>
                <cite>Verified Patient, Healthgrades</cite>
              </div>
              <div className="tdmd-emp-test">
                <blockquote>"Dr. Parth was professional, attentive, and made the visit feel easy and comfortable. He listened carefully, explained everything clearly, and prescribed medication that worked quickly."</blockquote>
                <cite>Verified Patient, Healthgrades</cite>
              </div>
              <div className="tdmd-emp-test">
                <blockquote>"Was very understanding, didn't try to get off the video call right away, kept asking me if I had any additional questions or concerns. Could not recommend Dr. Bhavsar enough!"</blockquote>
                <cite>Verified Patient, ZocDoc</cite>
              </div>
            </div>
            <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--tdmd-muted)' }}>
              Read all reviews: <a href="https://www.healthgrades.com/physician/dr-parth-bhavsar-xynq9m7" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>Healthgrades</a> · <a href="https://doctor.webmd.com/doctor/parth-bhavsar-e293ceba-555d-466e-ab94-d82e02d268db-overview" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>WebMD</a> · <a href="https://www.zocdoc.com/practice/teledirectmd-145823" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>ZocDoc</a>
            </p>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">FAQ</span>
              <h2>Questions employers ask before signing</h2>
            </div>
            <div className="tdmd-emp-faq">
              <details><summary>What does it cost the business?</summary><div><p>It depends on the option you choose. Employer-sponsored visits: you pay a set partner price for each completed visit, invoiced monthly, and your employees pay nothing. Voluntary benefit: you pay nothing and employees pay a partner price below our $79 standard rate. No PEPM, no implementation fee, no minimum.</p></div></details>
              <details><summary>How does TeleDirectMD get paid?</summary><div><p>Only from completed visits: billed to you under the sponsored option, paid by the employee under the voluntary option, or billed to in-network insurance in select states.</p></div></details>
              <details><summary>What about my employees' kids or dependents?</summary><div><p>Adults only today (18+). We plan to add pediatric care for ages 5 and up within the next 6 months.</p></div></details>
              <details><summary>Do you prescribe ADHD meds, benzos, or opioids?</summary><div><p>No. We do not prescribe controlled substances via telehealth. That's a deliberate clinical-safety decision — it keeps us aligned with DEA guidance and our malpractice scope.</p></div></details>
              <details><summary>We already have Teladoc through our carrier. Why add this?</summary><div><p>Carrier telehealth often goes unused: Mercer surveys from 2016 to 2021 found 7% to 18% of eligible employees used employer telemedicine. We're a supplement, not a replacement: physician-only care, the same physician whenever scheduling allows, and in-network billing in select states.</p></div></details>
              <details><summary>How fast can my team get a visit?</summary><div><p>Same-day or next-day video visits on most weekdays. <a href="/book-online/" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>See current openings →</a></p></div></details>
              <details><summary>What states do you cover?</summary><div><p>Dr. Bhavsar is licensed in 40+ states plus the District of Columbia. Visits are temporarily paused in Arkansas, Colorado, Illinois, New Jersey, and South Dakota. We do not currently serve Kansas, Massachusetts, New Mexico, Oregon, Rhode Island, or Wisconsin, and we plan to expand to all 50 states within the next 6 months. <a href="/states-we-serve/" style={{ color: 'var(--tdmd-teal)', fontWeight: 700 }}>See the full coverage map →</a></p></div></details>
              <details><summary>What if my team is on Cigna?</summary><div><p>Cigna is not in our in-network roster yet. Your team can still use sponsored visits or the partner price, and Cigna is on our credentialing roadmap.</p></div></details>
              <details><summary>Can our employees use HSA or FSA dollars?</summary><div><p>Yes. A TeleDirectMD telehealth visit is an IRS-qualified medical expense.</p></div></details>
              <details><summary>Can we reimburse employees through ICHRA or QSEHRA?</summary><div><p>Yes. TeleDirectMD visits are HRA-eligible. Consult your benefits counsel on plan-design specifics.</p></div></details>
              <details><summary>Is this an ERISA-regulated health plan?</summary><div><p>Under the voluntary option, the employer pays nothing, sets no terms and runs no enrollment; employees choose and pay for their own visits. Employer-sponsored visits are offered to employees enrolled in your medical plan. Talk to your benefits counsel about how either option fits your plan. This is general information, not legal advice.</p></div></details>
              <details><summary>What's the contract length?</summary><div><p>Month-to-month. Terminate at-will, any time. The agreement is one page.</p></div></details>
            </div>
          </div>
        </section>

        {/* ============ LEAD FORM ============ */}
        <section className="tdmd-emp-section">
          <div className="tdmd-emp-container">
            <LeadFormEmbed defaultPath="employer" />
          </div>
        </section>

      </div>

      {/* ============ COMPLIANCE FOOTER (above SiteFooter) ============ */}
      <section className="tdmd-emp-compliance">
        <div className="tdmd-emp-container">
          <div className="tdmd-emp-compliance-block">
            <h4>Service nature</h4>
            <p>TeleDirectMD provides direct-pay primary care telehealth and is <strong>not a health insurance product</strong>. This service complements, not replaces, your group health plan. Hospitalization, surgical care, specialty care, and emergency services are not provided. Maintain adequate health insurance.</p>
          </div>
          <div className="tdmd-emp-compliance-block">
            <h4>Plan and ERISA notes</h4>
            <p>Under the voluntary option, the employer makes no payment, sets no terms and does not enroll employees; employees choose and pay for their own visits. The employer-sponsored option is offered to employees enrolled in the employer's medical plan. Employers should consult benefits counsel on how either option fits their plan. General information, not legal advice.</p>
          </div>
          <div className="tdmd-emp-compliance-block">
            <h4>Outcomes and prescribing</h4>
            <p>Clinical outcomes vary by individual. No specific clinical or financial result is guaranteed. TeleDirectMD does not prescribe controlled substances via telehealth.</p>
          </div>
          <div className="tdmd-emp-compliance-block">
            <h4>Provider identity</h4>
            <p>Care provided by Parth Bhavsar, MD — Board-Certified Family Medicine Physician · NPI 1104323203 · Residency: University of Mississippi Medical Center, 2021 · Licensed in 40+ states + DC.</p>
          </div>
        </div>
      </section>
    </>
  );
}
