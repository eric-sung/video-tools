import { Metadata, Viewport } from 'next';

type RouteMetadata = {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  path: string;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://videotool.info';

export const siteMetadata = {
  title: 'Video Tools - Your All-in-One Video Solution',
  description: 'Free online video tools for compression, playback, and analysis',
  siteName: 'Video Tools',
  siteUrl,
  locale: 'en_US',
  twitterHandle: '@videotools',
};

export const defaultViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const routesMetadata: Record<string, RouteMetadata> = {
  '/': {
    title: 'Video Tools - Your All-in-One Video Solution',
    description: 'Free online video tools for compression, playback, and analysis. Compress, convert, edit and enhance your videos with our easy-to-use tools.',
    keywords: ['video tools', 'video compressor', 'video player', 'online video editor', 'free video tools'],
    ogImage: '/images/og-image.jpg',
    path: '/',
  },
  '/player': {
    title: 'Online Video Player - Play Any Video Format in Browser',
    description: 'Free online video player that supports all popular formats including MP4, WebM, and more. No installation required.',
    keywords: ['online video player', 'HTML5 video player', 'MP4 player', 'WebM player', 'video player online'],
    ogImage: '/images/og-video-player.jpg',
    path: '/player',
  },
  '/stream-player': {
    title: 'Online Stream Player - Play M3U8, HLS & MPEG-DASH Streams',
    description: 'Free online stream player that supports M3U8, HLS, MPEG-DASH and other streaming protocols. Watch live streams and online videos.',
    keywords: ['online stream player', 'M3U8 player', 'HLS player', 'MPEG-DASH player', 'live stream player'],
    ogImage: '/images/og-stream-player.jpg',
    path: '/stream-player',
  },
  '/compressor': {
    title: 'Video Compressor - Reduce Video Size Online',
    description: 'Compress your videos online for free without losing quality. Reduce video file size for email, social media, and websites.',
    keywords: ['video compressor', 'reduce video size', 'compress MP4', 'compress video online', 'free video compression'],
    ogImage: '/images/og-video-compressor.jpg',
    path: '/compressor',
  },
  '/mic-test': {
    title: 'Microphone Test - Check Your Mic Online',
    description: 'Test your microphone online for free. Check audio levels, record your voice, and ensure your mic is working properly.',
    keywords: ['microphone test', 'test mic online', 'check microphone', 'audio test', 'voice recorder'],
    ogImage: '/images/og-mic-test.jpg',
    path: '/mic-test',
  },
  '/webcam': {
    title: 'Webcam Test - Check Your Camera Online',
    description: 'Test your webcam online for free. Check camera functionality, take photos, and ensure your camera is working properly.',
    keywords: ['webcam test', 'test camera online', 'check webcam', 'camera test', 'online webcam tester'],
    ogImage: '/images/og-webcam-test.jpg',
    path: '/webcam',
  },
};

export function generateMetadata({ pathname }: { pathname: string }): Metadata {
  // Ensure we have a valid pathname
  const cleanPathname = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const routePath = cleanPathname || '/';
  
  // Default to home if route not found
  const route = routesMetadata[routePath] || routesMetadata['/'];
  const canonicalUrl = route.path === '/' ? siteUrl : `${siteUrl}${route.path}`;

  return {
    title: route.title,
    description: route.description,
    keywords: route.keywords,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: route.path,
    },
    openGraph: {
      title: route.title,
      description: route.description,
      url: canonicalUrl,
      siteName: siteMetadata.siteName,
      images: [
        {
          url: route.ogImage,
          width: 1200,
          height: 630,
          alt: route.title,
        },
      ],
      locale: siteMetadata.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: route.title,
      description: route.description,
      images: [route.ogImage],
      site: siteMetadata.twitterHandle,
      creator: siteMetadata.twitterHandle,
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
  };
}
