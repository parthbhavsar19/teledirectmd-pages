import { darkCSS } from '../../lib/dark-css';
import { COMPANIES } from '../../lib/companies';

const DESCRIPTION =
  'See who TeleDirectMD works with, and how health plans, employers, test makers, telehealth platforms and member groups can offer live video visits with a board-certified physician in 40+ states.';

export const metadata = {
  title: 'Who We Work With | Physician Video Visits for Plans, Employers and Groups | TeleDirectMD',
  description: DESCRIPTION,
  alternates: { canonical: 'https://teledirectmd.com/partners' },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  authors: [{ name: 'Parth Bhavsar, MD' }],
  openGraph: {
    type: 'website',
    siteName: 'TeleDirectMD',
    locale: 'en_US',
    title: 'Who We Work With | TeleDirectMD',
    description: DESCRIPTION,
    url: 'https://teledirectmd.com/partners',
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
  },
  twitter: {
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
    card: 'summary_large_image',
    title: 'Who We Work With | TeleDirectMD',
    description: DESCRIPTION,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://teledirectmd.com/partners#breadcrumbs',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://teledirectmd.com/' },
        { '@type': 'ListItem', position: 2, name: 'Partners', item: 'https://teledirectmd.com/partners/' },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://teledirectmd.com/partners#webpage',
      url: 'https://teledirectmd.com/partners/',
      name: 'Who We Work With',
      description: DESCRIPTION,
      inLanguage: 'en-US',
      breadcrumb: { '@id': 'https://teledirectmd.com/partners#breadcrumbs' },
      isPartOf: { '@id': 'https://teledirectmd.com/#website' },
      about: { '@id': 'https://teledirectmd.com/#organization' },
      datePublished: '2026-10-23',
      dateModified: '2026-12-31',
    },
    {
      '@type': 'Service',
      '@id': 'https://teledirectmd.com/partners#service',
      serviceType: 'Physician video visits for organizations',
      provider: { '@id': 'https://teledirectmd.com/#organization' },
      areaServed: 'United States',
      description:
        'Live video visits with a board-certified physician for the members, employees and customers of health plans, health shares, employers, home test makers, telehealth platforms, travel groups, and tribal and rural health organizations. Adults 18+ in states we serve.',
    },
  ],
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap');
.ww{--teal:#006B73;--teal-dark:#004F55;--navy:#003E52;--text:#3F4E5C;--border:#D9E4E8;--band:#EEF7F8;--orange:#FF5A36;
  font-family:'DM Sans',-apple-system,sans-serif;color:var(--text);font-size:17px;line-height:1.6;background:var(--page,#fff)}
.ww *{box-sizing:border-box}
.ww-in{max-width:1120px;margin:0 auto;padding:0 24px}
.ww h1,.ww h2{font-family:'DM Serif Display',Georgia,serif;font-weight:400;color:var(--navy);margin:0;letter-spacing:-.5px;text-wrap:balance}
.ww p{margin:0;text-wrap:pretty}
.ww a:focus-visible{outline:3px solid var(--orange);outline-offset:3px;border-radius:6px}
.ww-hero{text-align:center;padding:72px 0 44px}
.ww h1{font-size:clamp(38px,5vw,56px);line-height:1.12}
.ww-hero p{font-size:19px;margin-top:16px}
.ww-wall{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,1fr);border:1px solid var(--border);border-radius:14px;background:#fff;overflow:hidden}
.ww-wall li+li{border-left:1px solid #D9E4E8}
.ww-wall a{display:flex;flex-direction:column;align-items:center;height:100%;padding:36px 16px 24px;text-decoration:none;color:#4A5B68;transition:background .2s}
.ww-wall a:hover{background:#F2FAFB}
.ww-mark{display:flex;align-items:center;justify-content:center;height:116px}
.ww-mark img{display:block;width:var(--w);height:auto;max-width:100%}
.ww-mark img.plate{border-radius:8px}
.ww-wall span.k{font-size:15px;margin-top:20px}
.ww-note{font-size:14px;line-height:1.55;text-align:center;margin:18px auto 0 !important;max-width:46em}
.ww-help{padding:88px 0 92px}
.ww h2{font-size:clamp(30px,3.4vw,42px);line-height:1.15}
.ww-help .ww-in{display:grid;grid-template-columns:4fr 7fr;gap:32px 64px}
.ww-help dl{margin:0}
.ww-help dl div{display:grid;grid-template-columns:6fr 8fr;gap:4px 24px;padding:17px 0;border-bottom:1px solid var(--border)}
.ww-help dl div:first-child{padding-top:9px}
.ww-help dl div:last-child{border-bottom:0}
.ww-help dt{font-weight:700;color:var(--navy);font-size:18px}
.ww-help dd{margin:0}
.ww-help dd a{white-space:nowrap;color:var(--teal);text-underline-offset:.18em}
.ww-reach{background:var(--band)}
.ww-reach .ww-in{display:grid;grid-template-columns:7fr 4fr;gap:40px;align-items:end}
.ww-reach .t{padding:76px 0 80px}
.ww-reach p{font-size:19px;margin-top:12px;max-width:30em}
.ww-ways{display:flex;flex-wrap:wrap;align-items:center;gap:16px 30px;margin-top:30px}
.ww .ww-btn{display:inline-block;padding:16px 30px;background:var(--teal);color:var(--btn,#fff);font-weight:600;font-size:17px;text-decoration:none;border-radius:8px;transition:background .2s}
.ww .ww-btn:hover{background:var(--teal-dark)}
.ww-ways a:not(.ww-btn){color:var(--teal);font-weight:600;text-underline-offset:.18em}
.ww-reach img{display:block;width:min(290px,100%);height:auto;margin:44px 0 0 auto}
.ww .ww-legal{padding:34px 24px 40px;font-size:14px;line-height:1.6}
.ww-legal p{max-width:72em}
@media (max-width:860px){
  .ww-hero{padding:48px 0 32px}.ww-hero p{font-size:18px}
  .ww-wall{grid-template-columns:1fr 1fr}
  .ww-wall li:nth-child(odd){border-left:0}
  .ww-wall li:nth-child(5){grid-column:1/-1}
  .ww-wall li:nth-child(n+3){border-top:1px solid #D9E4E8}
  .ww-wall a{padding:20px 14px 18px}.ww-mark{height:104px}.ww-mark img{width:calc(var(--w)*.76)}
  .ww-wall span.k{margin-top:8px;text-align:center}
  .ww-help{padding:60px 0}
  .ww-help .ww-in{grid-template-columns:1fr;gap:20px}
  .ww-reach .ww-in{grid-template-columns:1fr;gap:0}.ww-reach .t{padding:56px 0 0}
  .ww-reach img{width:230px;margin:36px auto 0}
}
@media (max-width:520px){.ww-help dl div{grid-template-columns:1fr;padding:14px 0}.ww .ww-btn{width:100%;text-align:center}}
` + darkCSS(`
DARK .ww{--page:#0A171C;--teal:#2BC4CF;--teal-dark:#5FD6DE;--navy:#E2EDF0;--text:#B4C6CD;--border:#2B4652;--band:#10262D;--btn:#04252B;}
`);

const HELP = [
  ['Plans and health shares', 'A doctor your members can see by video.'],
  ['Employers and brokers', <>Flat-fee visits for a whole team. <a href="/employers/">Details</a></>],
  ['Home test makers', 'A physician for customers who test positive.'],
  ['Telehealth platforms', 'Live visits where you need a physician.'],
  ['Travel and member groups', 'Care on the road, in 40+ states.'],
  ['Tribal and rural health', <>Video visits far from a clinic. <a href="/partners/tribal-health-alaska/">Alaska brief</a></>],
];

export default function PartnersPage() {
  return (
    <div className="ww">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ww-in">
        <section className="ww-hero"><h1>Who we work with</h1><p>Companies that help people reach a doctor and afford their care.</p></section>
        <ul className="ww-wall">
          {COMPANIES.map(c => <li key={c.name}><a href={c.url} target="_blank" rel="noopener"><span className="ww-mark"><img src={c.logo} alt={c.name} className={c.plate ? 'plate' : undefined} style={{ '--w': c.w + 'px' }} /></span><span className="k">{c.kind}</span></a></li>)}
        </ul>
        <p className="ww-note">A logo here isn&apos;t an endorsement or in-network coverage. Health care sharing is not insurance.</p>
      </div>
      <section className="ww-help"><div className="ww-in"><h2>Who we can help</h2>
        <dl>{HELP.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div></section>
      <section className="ww-reach"><div className="ww-in">
        <div className="t"><h2>Work with us</h2><p>Tell us who you serve. We reply within one business day.</p>
          <div className="ww-ways"><a className="ww-btn" href="https://form.jotform.com/262775281673063" target="_blank" rel="noopener">Get in touch</a><a href="mailto:contact@teledirectmd.com?subject=Working%20together">contact@teledirectmd.com</a><a href="tel:+16789561855">678-956-1855</a></div></div>
        <img src="/images/wwt/bhavsar-hero-cutout.webp" width="640" height="806" alt="Parth Bhavsar, MD" />
      </div></section>
      <div className="ww-legal ww-in"><p>TeleDirectMD is the trade name of Mahavir Health Services, LLC. Care for patients in California, Texas and New York is provided by TeleDirectMD, a California professional medical corporation, TeleDirectMD, PLLC and Parth Bhavsar Medicine PLLC, respectively. Visits are for adults 18+ in states we serve. The treating physician makes all treatment decisions; no diagnosis, prescription or outcome is guaranteed.</p></div>
    </div>
  );
}
