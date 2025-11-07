import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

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

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen flex flex-col`}>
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
