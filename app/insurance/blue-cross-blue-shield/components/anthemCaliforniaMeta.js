// Kept out of AnthemCaliforniaClient.js: that file is a client module, and a plain value
// imported from one reaches generateMetadata() as an empty reference, which left the page
// with no title, description or canonical.
const URL = 'https://teledirectmd.com/insurance/blue-cross-blue-shield/california';

export const ANTHEM_CA_META = {
  title: 'Online Doctor That Accepts Anthem Blue Cross PPO in California | TeleDirectMD',
  description:
    'TeleDirectMD is in-network with Anthem Blue Cross in California for Commercial PPO, Indemnity, and Medicare PPO plans, effective September 23, 2026. Same-day video visits with a board-certified MD. HMO and Medi-Cal not included.',
  alternates: { canonical: URL },
  openGraph: {
    images: ['https://teledirectmd.com/images/tdmd-og-navy.png'],
    title: 'Online Doctor That Accepts Anthem Blue Cross PPO in California | TeleDirectMD',
    description: 'In-network with Anthem Blue Cross PPO, Indemnity, and Medicare PPO plans in California, effective September 23, 2026.',
    url: URL,
    siteName: 'TeleDirectMD',
    type: 'website',
  },
};
