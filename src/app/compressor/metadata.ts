import { Metadata } from 'next';
import { siteMetadata } from '../metadata';

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Video Compressor - Compress Videos Online for Free';
  const description = 'Compress your videos online for free. Reduce video file size without losing quality. Supports MP4, WebM, MOV and more.';
  const url = `${siteMetadata.siteUrl}/compressor`;

  return {
    title: {
      default: title,
      template: `%s | ${siteMetadata.siteName}`,
    },
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: siteMetadata.siteName,
      locale: siteMetadata.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: siteMetadata.twitterHandle,
    },
    alternates: {
      canonical: url,
    },
  };
}
