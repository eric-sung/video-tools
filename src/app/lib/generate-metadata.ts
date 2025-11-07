import { Metadata } from 'next';
import { siteMetadata } from '../metadata';

type RouteMetadata = {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  path: string;
};

export function generatePageMetadata(routeMetadata: RouteMetadata): Metadata {
  const url = `${siteMetadata.siteUrl}${routeMetadata.path}`;
  
  return {
    title: routeMetadata.title,
    description: routeMetadata.description,
    keywords: routeMetadata.keywords,
    openGraph: {
      type: 'website',
      locale: siteMetadata.locale,
      url,
      title: routeMetadata.title,
      description: routeMetadata.description,
      siteName: siteMetadata.siteName,
      images: [
        {
          url: routeMetadata.ogImage,
          width: 1200,
          height: 630,
          alt: routeMetadata.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: routeMetadata.title,
      description: routeMetadata.description,
      images: [routeMetadata.ogImage],
      creator: siteMetadata.twitterHandle,
    },
  };
}
