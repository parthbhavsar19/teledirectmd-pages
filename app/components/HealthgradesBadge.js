'use client';

import Script from 'next/script';

// Healthgrades patient-experience badge for Dr. Bhavsar's profile (XYNQ9M7).
// Loaded lazily after page load so it never blocks rendering.
// Keep this off intake, booking and any page where patients enter health
// information: it is a third-party script.
export default function HealthgradesBadgeScript() {
  return (
    <Script
      src="https://apps.healthgrades.com/pes/hgpesb/assets/js/hgpesb.js"
      strategy="lazyOnload"
      onLoad={() => {
        try {
          window.HGPESB.customize({
            token: 'ba0c97e116f441ad934f0fb66d8dd884',
            cid: '18bdpes0001',
          }).start();
        } catch (e) {
          // Badge is optional; the fallback profile link stays in place.
        }
      }}
    />
  );
}
