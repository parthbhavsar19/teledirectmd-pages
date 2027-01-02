import AetnaHubClient from './AetnaHubClient';

export const metadata = {
  title: 'Online Doctor That Accepts Aetna Insurance | TeleDirectMD',
  description: 'TeleDirectMD accepts Aetna PPO, HMO, EPO, POS, and Medicare Advantage plans in 12 states (California excludes HMO, QPOS and Medicare Advantage). Board-certified physician. Same-day video visits for UTI (women only), sinus infection, asthma, hypertension & more. Check your state.',
  alternates: { canonical: 'https://teledirectmd.com/insurance/aetna' },
  openGraph: {
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
    title: 'Online Doctor That Accepts Aetna Insurance | TeleDirectMD',
    description: 'In-network with Aetna in AZ, CA, FL, GA, LA, MI, MN, NC, OH, PA, TN, and WA. Board-certified physician. Same-day video visits.',
    url: 'https://teledirectmd.com/insurance/aetna',
    siteName: 'TeleDirectMD',
    type: 'website',
  },
};

export default function AetnaPage() {
  return <AetnaHubClient />;
}
