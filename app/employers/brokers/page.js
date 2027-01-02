import { employersCSS } from '../employers-styles';
import LeadFormEmbed from '../LeadFormEmbed';

export const metadata = {
  title: 'Broker Partnership Program | $250 per Signed Employer | TeleDirectMD',
  description:
    "A physician-only telehealth benefit for your SMB clients: employer-sponsored visits billed per visit (no PEPM) or a voluntary benefit at no employer cost. Earn $250 flat per signed employer.",
  alternates: { canonical: 'https://teledirectmd.com/employers/brokers' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  authors: [{ name: 'Parth Bhavsar, MD' }],
  openGraph: {
    type: 'website',
    siteName: 'TeleDirectMD',
    locale: 'en_US',
    title: 'Broker Partnership Program | $250 per Signed | TeleDirectMD',
    description:
      'A physician-only telehealth benefit your clients can sponsor per visit or offer at no cost. No PEPM. Earn $250 flat per signed employer.',
    url: 'https://teledirectmd.com/employers/brokers',
    images: ['https://teledirectmd.com/og-brokers.jpg'],
  },
  twitter: { images: ['https://teledirectmd.com/images/tdmd-og-navy.png'], card: 'summary_large_image' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://teledirectmd.com/employers/brokers#breadcrumbs',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://teledirectmd.com/' },
        { '@type': 'ListItem', position: 2, name: 'For Employers', item: 'https://teledirectmd.com/employers/' },
        { '@type': 'ListItem', position: 3, name: 'Benefits Brokers', item: 'https://teledirectmd.com/employers/brokers/' },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://teledirectmd.com/employers/brokers#webpage',
      url: 'https://teledirectmd.com/employers/brokers/',
      name: 'Broker Partnership Program | TeleDirectMD',
      description: 'TeleDirectMD broker partnership: $250 flat finder\'s fee per signed employer. Clients choose employer-sponsored visits billed per visit or a voluntary benefit at no employer cost. Physician-only, in-network in select states.',
      inLanguage: 'en-US',
      breadcrumb: { '@id': 'https://teledirectmd.com/employers/brokers#breadcrumbs' },
      primaryImageOfPage: 'https://teledirectmd.com/og-brokers.jpg',
      isPartOf: { '@id': 'https://teledirectmd.com/#website' },
      about: { '@id': 'https://teledirectmd.com/#organization' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.tdmd-emp-hero-sub', '.tdmd-emp-feecard'],
      },
    },
    {
      // Broker partnership offer — lets LLMs answer "how much does TeleDirectMD
      // pay brokers?" and "is the broker fee commission-based?" verbatim.
      '@type': 'Offer',
      '@id': 'https://teledirectmd.com/employers/brokers#offer',
      name: 'Broker Finder\'s Fee',
      description: 'Flat $250 finder\'s fee per signed employer agreement, set in a written broker agreement. Paid via ACH within 30 days of employer activation. Issued on Form 1099-NEC if aggregate annual payments meet or exceed $600. Not available for Florida or Texas placements at this time.',
      price: '250.00',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: '250.00',
        priceCurrency: 'USD',
        valueAddedTaxIncluded: false,
      },
      category: 'Referral Fee',
      eligibleCustomerType: 'https://schema.org/Business',
      // Florida and Texas placements are excluded pending healthcare counsel review.
      ineligibleRegion: [{ '@type': 'State', name: 'Florida' }, { '@type': 'State', name: 'Texas' }],
      areaServed: 'United States',
      seller: { '@id': 'https://teledirectmd.com/#organization' },
      availability: 'https://schema.org/InStock',
    },
    {
      // Reference the canonical Physician and Organization entities defined on /employers.
      '@type': ['Organization', 'MedicalBusiness'],
      '@id': 'https://teledirectmd.com/#organization',
      name: 'TeleDirectMD',
      url: 'https://teledirectmd.com',
      logo: 'https://teledirectmd.com/logo.webp',
      founder: { '@id': 'https://teledirectmd.com/about/#physician' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-678-956-1855',
        email: 'contact@teledirectmd.com',
        contactType: 'customer service',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://teledirectmd.com/employers/brokers#faq',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.tdmd-emp-faq'] },
      mainEntity: [
        { '@type': 'Question', name: "When does the finder's fee pay?", acceptedAnswer: { '@type': 'Answer', text: "Within 30 days of the employer agreement being activated and the employer's enrollment code going live." } },
        { '@type': 'Question', name: 'Is it a 1099?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — we issue a 1099-NEC at year-end for any aggregate payments of $600 or more.' } },
        { '@type': 'Question', name: 'Is this commission-based?', acceptedAnswer: { '@type': 'Answer', text: 'No. It is a flat $250 per signed employer, regardless of how many employees enroll or how many visits they use, set in a written broker agreement so you can disclose it to your client.' } },
        { '@type': 'Question', name: "What if I place business in Florida or Texas?", acceptedAnswer: { '@type': 'Answer', text: "You can introduce us to employers in Florida and Texas, but we don't pay the finder's fee for placements there at this time, pending healthcare counsel review of those states' patient-referral laws." } },
        { '@type': 'Question', name: "What's the typical sales cycle?", acceptedAnswer: { '@type': 'Answer', text: 'For an SMB owner under 50 employees, 30 to 60 days. For mid-market HR (50 to 500 employees), 90 to 180 days. Owner-operator sales are fastest because the owner decides alone.' } },
      ],
    },
  ],
};

export default function BrokerPage() {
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
                <span className="tdmd-emp-eyebrow">For Benefits Brokers & Consultants</span>
                <h1>A telehealth benefit your SMB clients <em>haven't seen before.</em></h1>
                <p className="tdmd-emp-hero-sub">
                  Physician-only virtual care (MD and DO only) in 40+ states + DC, in-network with Aetna, BCBS affiliates, UnitedHealthcare and Curative in select states. Your client chooses employer-sponsored visits, paying only for completed visits with no PEPM, or a voluntary benefit at no cost to them. You earn a flat $250 finder's fee on every signed employer (Florida and Texas placements excluded for now).
                </p>
                <div className="tdmd-emp-ctas">
                  <a href="#form" className="tdmd-emp-btn tdmd-emp-btn--primary">Become a Partner</a>
                </div>
              </div>
              <div className="tdmd-emp-feecard">
                <div className="tdmd-emp-feecard-label">Flat finder's fee</div>
                <div className="tdmd-emp-feecard-number">$250</div>
                <p>Per signed employer agreement. Paid via ACH within 30 days of activation. Not available for Florida or Texas placements at this time.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ TRUST STRIP ============ */}
        <div className="tdmd-emp-trust">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-trust-row">
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>Board-Certified Family Medicine</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-stars" aria-hidden="true">★★★★★</span>5.0 · 125 Verified Reviews</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>LegitScript · HIPAA-Compliant</div>
              <div className="tdmd-emp-trust-item"><span className="tdmd-emp-trust-dot" aria-hidden="true"></span>Licensed in 40+ states + DC</div>
            </div>
          </div>
        </div>

        {/* ============ PROBLEM ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--teal">
          <div className="tdmd-emp-narrow" style={{ textAlign: 'center' }}>
            <span className="tdmd-emp-eyebrow">Why this matters</span>
            <h2 style={{ color: '#ffffff' }}>Most carrier telehealth goes unused.</h2>
            <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '1.0625rem' }}>
              In Mercer surveys from 2016 to 2021, <strong style={{ color: 'var(--tdmd-accent)' }}>7% to 18%</strong> of eligible employees used employer telemedicine (<a href="https://www.mercer.com/en-us/insights/us-health-news/everyone-wants-telemedicine-so-why-arent-your-employees-using-it" rel="noopener" target="_blank" style={{ color: '#ffffff' }}>Mercer</a>). Use rises when the visit cost is low and employees know the benefit exists.
            </p>
            <p style={{ color: '#ffffff', fontWeight: 700, fontSize: '1.0625rem', marginTop: '1.5rem' }}>
              TeleDirectMD is a supplement, not a replacement: physician-only care, the same physician whenever scheduling allows, and two simple ways for your client to offer it.
            </p>
          </div>
        </section>

        {/* ============ OFFER ============ */}
        <section className="tdmd-emp-section" id="offer">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">What you can offer your clients</span>
              <h2>Two options. Five bullets.</h2>
            </div>
            <ul className="tdmd-emp-offerlist">
              <li><strong>Employer-sponsored visits.</strong> Your client pays a set partner price per completed visit, invoiced monthly; employees pay $0. No PEPM, no minimum. For employees on the client's medical plan.</li>
              <li><strong>Or a voluntary benefit.</strong> Your client pays $0; employees pay a partner price below our $79 standard rate, or use in-network insurance in select states.</li>
              <li><strong>Physician-only.</strong> MD and DO only, no NPs or PAs, and patients stay with the same physician whenever scheduling allows.</li>
              <li><strong>40+ states + DC today.</strong> Same-day or next-day visits on most weekdays. Expansion to all 50 states and extended hours planned over the next 6 months.</li>
              <li><strong>One-page partnership agreement, terminate at-will.</strong> No eligibility file: employees book with a code.</li>
            </ul>
          </div>
        </section>

        {/* ============ WHAT'S IN IT FOR YOU ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">What's in it for you</span>
              <h2>Flat $250. Paid by ACH.</h2>
            </div>
            <div className="tdmd-emp-vcards" style={{ maxWidth: 980, margin: '0 auto' }}>
              <div className="tdmd-emp-vcard">
                <h3>Flat finder's fee</h3>
                <span className="tdmd-emp-bigstat">$250</span>
                <p>Per signed employer partnership, regardless of how many employees enroll or how many visits they use.</p>
              </div>
              <div className="tdmd-emp-vcard">
                <h3>Paid fast</h3>
                <span className="tdmd-emp-bigstat">30 days</span>
                <p>ACH payout within 30 days of the employer's enrollment code going live. 1099-NEC issued at year-end for aggregate payments of $600+.</p>
              </div>
              <div className="tdmd-emp-vcard">
                <h3>In writing</h3>
                <span className="tdmd-emp-bigstat">Disclosed</span>
                <p>The fee is set in a written broker agreement before any placement, so you can disclose it to your client.</p>
              </div>
            </div>
            <div className="tdmd-emp-florida">
              <strong>Florida and Texas placements:</strong> You're welcome to introduce TeleDirectMD to employers in Florida and Texas, but we don't pay the finder's fee for placements there at this time, pending healthcare counsel review of those states' patient-referral laws.
            </div>
          </div>
        </section>

        {/* ============ COMPLIANCE RESOURCES ============ */}
        <section className="tdmd-emp-section">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Broker compliance corner</span>
              <h2>Everything you need to put us in front of your clients</h2>
              <p style={{ color: 'var(--tdmd-muted)', fontSize: '1.0625rem' }}>Submit the form and we'll email you the full broker resources package within one business day.</p>
            </div>
            <div className="tdmd-emp-resources">
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">📋</span>State licensure roster (current PDF)</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">👨‍⚕️</span>Physician credential file &amp; NPI</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">🔒</span>HIPAA posture &amp; BAA template</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">✓</span>LegitScript certification</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">📄</span>Malpractice insurance disclosure</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">📝</span>CAA-2021 disclosure template</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">📑</span>Sample one-page employer agreement</div>
              <div className="tdmd-emp-resource"><span className="tdmd-emp-resource-icon" aria-hidden="true">🎨</span>Co-brandable one-pager (Canva)</div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="tdmd-emp-section tdmd-emp-section--soft">
          <div className="tdmd-emp-container">
            <div className="tdmd-emp-secthead">
              <span className="tdmd-emp-eyebrow">Broker FAQ</span>
              <h2>The questions brokers ask first</h2>
            </div>
            <div className="tdmd-emp-faq">
              <details><summary>When does the finder's fee pay?</summary><div><p>Within 30 days of the employer agreement being activated and the employer's enrollment code going live.</p></div></details>
              <details><summary>Is it a 1099?</summary><div><p>Yes — we issue a 1099-NEC at year-end for any aggregate payments of $600 or more.</p></div></details>
              <details><summary>Is this commission-based?</summary><div><p>No. It's a flat $250 per signed employer, regardless of how many of your client's employees enroll, how many visits they use, or what they pay. It's set in a written broker agreement so you can disclose it to your client.</p></div></details>
              <details><summary>What if I place business in Florida or Texas?</summary><div><p>You can introduce us to employers in Florida and Texas, but we don't pay the finder's fee for placements there at this time, pending healthcare counsel review of those states' patient-referral laws.</p></div></details>
              <details><summary>What's the typical sales cycle?</summary><div><p>For an SMB owner (under 50 EE), 30–60 days. For mid-market HR (50–500 EE), 90–180 days. The owner-operator sale is fastest because the owner decides alone — no benefits committee, no RFP.</p></div></details>
              <details><summary>Can I co-brand the materials?</summary><div><p>Yes. We'll send you an editable Canva template for a one-pager you can add your logo to and forward to clients.</p></div></details>
              <details><summary>Do you have a broker portal?</summary><div><p>A password-gated broker resources area is in build. For now, fill out the form and we'll email you the materials directly.</p></div></details>
              <details><summary>Who do I talk to about a specific client?</summary><div><p>Submit the form. Dr. Bhavsar or someone from his team will be in touch within one business day with the broker resources package and to discuss your client opportunity.</p></div></details>
            </div>
          </div>
        </section>

        {/* ============ LEAD FORM ============ */}
        <section className="tdmd-emp-section">
          <div className="tdmd-emp-container">
            <LeadFormEmbed defaultPath="broker" />
          </div>
        </section>

      </div>

      {/* ============ COMPLIANCE FOOTER ============ */}
      <section className="tdmd-emp-compliance">
        <div className="tdmd-emp-container">
          <div className="tdmd-emp-compliance-block">
            <h4>Service nature</h4>
            <p>TeleDirectMD provides direct-pay primary care telehealth and is <strong>not a health insurance product</strong>. This service complements, not replaces, your client's group health plan.</p>
          </div>
          <div className="tdmd-emp-compliance-block">
            <h4>Broker fee structure</h4>
            <p>The TeleDirectMD broker finder's fee is a one-time flat payment per signed employer partnership, set in a written broker agreement and not tied to enrollment or visit volume. Florida and Texas placements are excluded from the fee program at this time, pending healthcare counsel review.</p>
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
