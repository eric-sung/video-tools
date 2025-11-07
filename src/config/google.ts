// Google Analytics and AdSense configuration
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID || 'G-56KYM1RMMD';
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-7708899067169732';

// Check if Google Analytics is enabled
export const GA_ENABLED = !!GA_TRACKING_ID;

// Check if AdSense is enabled
export const ADSENSE_ENABLED = !!ADSENSE_CLIENT_ID;
