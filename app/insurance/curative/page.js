import CurativeHubClient from './CurativeHubClient';

export const metadata = {
  title: 'Online Doctor That Accepts Curative Insurance | TeleDirectMD',
  description: 'TeleDirectMD is in-network with Curative Commercial PPO, EPO, and self-funded plans for members in 16 states, including California, Florida, Georgia, and Texas, effective July 7, 2026. Members who complete their annual Baseline Visit typically pay $0 for a virtual visit. $79 flat self-pay is always available.',
  alternates: { canonical: 'https://teledirectmd.com/insurance/curative/' },
  openGraph: {
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
    title: 'Online Doctor That Accepts Curative Insurance | TeleDirectMD',
    description: 'In-network with Curative Commercial PPO, EPO, and self-funded plans in 16 states, including California, Florida, Georgia, and Texas. Same-day video visits with Parth Bhavsar, MD, board-certified in Family Medicine.',
    url: 'https://teledirectmd.com/insurance/curative/',
    siteName: 'TeleDirectMD',
    type: 'website',
  },
};

export default function CurativePage() {
  return <CurativeHubClient />;
}
