import { Plus_Jakarta_Sans } from 'next/font/google';
import { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import GoogleAdSense from '@/components/ads/GoogleAdSense';
import { siteMetadata, defaultViewport, routesMetadata } from './metadata';
import { StructuredData } from '@/components/seo/StructuredData';

// Base metadata that applies to all pages
export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.siteName}`,
  },
  description: siteMetadata.description,
  authors: [{ name: siteMetadata.siteName }],
  creator: siteMetadata.siteName,
  publisher: siteMetadata.siteName,
  generator: 'Next.js',
  applicationName: siteMetadata.siteName,
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.svg' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: ['/images/logo.svg'],
    apple: [
      { url: '/images/logo.svg', sizes: '180x180', type: 'image/svg+xml' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE',
    yandex: 'YANDEX_VERIFICATION_CODE',
  },
  other: {
    'msapplication-TileColor': '#4f46e5',
    'theme-color': '#4f46e5',
  },
};

export const viewport: Viewport = {
  ...defaultViewport,
  themeColor: '#4f46e5',
};

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Define tools for structured data
  const tools = [
    routesMetadata['/player'],
    routesMetadata['/stream-player'],
    routesMetadata['/compressor'],
    routesMetadata['/mic-test'],
    routesMetadata['/webcam']
  ].filter(Boolean).map(tool => ({
    name: tool.title,
    description: tool.description,
    url: `${siteMetadata.siteUrl}${tool.path}`,
    image: tool.ogImage
  }));

  return (
    <html lang="en" className={`${plusJakartaSans.variable} font-sans`} suppressHydrationWarning>
      <head>
        <StructuredData tools={tools} />
      </head>
      <body className={`${plusJakartaSans.className} bg-gray-50 min-h-screen flex flex-col`}>
        <GoogleAnalytics />
        <GoogleAdSense />
        <Providers>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
