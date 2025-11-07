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
  description: 'Free online video tools for compression, playback, and analysis. Compress, convert, edit and enhance your videos with our easy-to-use tools. No installation required!',
  keywords: [
    'video tools', 'video compressor', 'video player', 'stream player', 'webcam test', 'microphone test',
    'online video editor', 'video converter', 'compress video', 'video trimmer', 'video merger',
    'MP4 tools', 'WebM tools', 'video optimization', 'free video tools'
  ],
  authors: [{ name: 'Video Tools Team' }],
  creator: 'Video Tools',
  publisher: 'Video Tools',
  metadataBase: new URL('https://videotool.info'),
  alternates: {
    canonical: '/',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Video Tools - Your All-in-One Video Solution',
    description: 'Free online video tools for compression, playback, and analysis. No installation required!',
    url: 'https://videotool.info',
    siteName: 'Video Tools',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Video Tools - Online Video Solutions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Tools - Online Video Solutions',
    description: 'Free online video tools for all your needs. Compress, play, convert and edit videos easily!',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Video Tools - Online Video Solutions',
      },
    ],
    site: '@videotools',
    creator: '@videotools',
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
