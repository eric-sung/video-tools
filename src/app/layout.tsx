import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import GoogleAdSense from '@/components/ads/GoogleAdSense';

export const metadata: Metadata = {
  title: 'Video Tools - Your All-in-One Video Solution',
  description: 'Free online video tools for compression, playback, and analysis',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Video Tools - Your All-in-One Video Solution',
    description: 'Free online video tools for compression, playback, and analysis',
    url: 'https://yourdomain.com',
    siteName: 'Video Tools',
    images: [
      {
        url: '/images/og-image.jpg', // You might want to add this later
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Tools',
    description: 'Free online video tools for compression, playback, and analysis',
    images: ['/images/og-image.jpg'], // You might want to add this later
  },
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
  return (
    <html lang="en" className={`${plusJakartaSans.variable} font-sans`}>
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
