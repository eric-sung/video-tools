'use client';

import Script from 'next/script';
import { ADSENSE_CLIENT_ID, ADSENSE_ENABLED } from '@/config/google';

export default function GoogleAdSense() {
  if (!ADSENSE_ENABLED) {
    return null;
  }

  return (
    <>
      {/* Google AdSense */}
      <Script
        id="adsbygoogle-init"
        strategy="afterInteractive"
        crossOrigin="anonymous"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
      />
    </>
  );
}
