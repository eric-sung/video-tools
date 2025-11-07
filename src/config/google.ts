// Google Analytics and AdSense configuration
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID || '';
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '';

// Check if Google Analytics is enabled
export const GA_ENABLED = !!GA_TRACKING_ID;

// Check if AdSense is enabled
export const ADSENSE_ENABLED = !!ADSENSE_CLIENT_ID;
