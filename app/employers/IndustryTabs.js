'use client';
import { useState } from 'react';

const TABS = [
  {
    id: 'trucking',
    label: 'Trucking & Logistics',
    title: 'Trucking & Logistics',
    body: 'Drivers can\'t stop on a route to see a doctor. Our visits handle the routine: refills of established blood pressure, diabetes, asthma, and thyroid medications, plus acute illness like sinus infections and UTIs (women only). You can sponsor visits and pay only for the ones your drivers use, or offer a voluntary benefit at no cost to you; drivers can also use in-network insurance in select states. Same-day or next-day video visits from any truck stop. We do not perform DOT physicals; those still require an in-person FMCSA-certified Medical Examiner.',
    detailHref: '/employers/trucking/',
  },
  {
    id: 'restaurants',
    label: 'Restaurants & QSR',
    title: 'Multi-Unit Restaurants & QSR',
    body: '22% of food preparation and serving workers have no health insurance (US Census Bureau). Contact dermatitis, stomach bugs, colds and flu, skin infections, and standard work-excuse notes are all handled by video. Sponsor visits per use, or offer a voluntary benefit at no cost to you. Fresh burns and cuts go to in-person care.',
    detailHref: '/employers/restaurants/',
  },
  {
    id: 'homecare',
    label: 'Home Healthcare',
    title: 'Home Healthcare Agencies',
    body: 'Caregivers can\'t leave a patient to see a doctor. Acute illness, skin problems from handwashing and gloves, UTIs (women only), and refills of established chronic medications, all by video. Median caregiver turnover was 75% in 2024 (Activated Insights). Injuries from transfers and credentialing workflows (TB, Hep B) still go through in-person care and your occupational medicine vendor.',
    detailHref: '/employers/home-care/',
  },
  {
    id: 'construction',
    label: 'Construction & Trades',
    title: 'Non-Union Construction & Trades',
    body: 'Construction has the second-highest uninsured rate of any occupation (27.8%). We provide care for the routine: skin infections, poison ivy, tick bites, colds and flu, and refills of established blood pressure, diabetes, and asthma medications. Injuries go to in-person care. OSHA medical surveillance (respirator clearances, silica, lead/asbestos) remains with your occupational medicine vendor.',
    detailHref: '/employers/construction/',
  },
  {
    id: 'cleaning',
    label: 'Cleaning & Janitorial',
    title: 'Cleaning & Janitorial Services',
    body: 'Contact dermatitis, asthma and blood pressure refills, skin problems, and acute illness. ~27% of building service workers work non-daytime shifts. For workers\' comp evaluations or OSHA recordkeeping, your operator continues to use its dedicated vendors — we are a primary-care practice for the day-to-day.',
    detailHref: '/employers/cleaning/',
  },
];

export default function IndustryTabs() {
  const [activeId, setActiveId] = useState('trucking');
  return (
    <>
      <div className="tdmd-emp-tabs" role="tablist" aria-label="Industries we serve">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeId === t.id}
            aria-controls={`tdmd-emp-panel-${t.id}`}
            id={`tdmd-emp-tab-${t.id}`}
            className="tdmd-emp-tab"
            onClick={() => setActiveId(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`tdmd-emp-panel-${t.id}`}
          aria-labelledby={`tdmd-emp-tab-${t.id}`}
          className="tdmd-emp-tabpanel"
          hidden={activeId !== t.id}
        >
          <h3>{t.title}</h3>
          <p>{t.body}</p>
          {t.detailHref && (
            <p style={{ marginTop: '0.85rem' }}>
              <a href={t.detailHref} className="tdmd-emp-tablink" aria-label={`See full ${t.title} page`}>
                See the full {t.label.toLowerCase()} page →
              </a>
            </p>
          )}
        </div>
      ))}
    </>
  );
}
