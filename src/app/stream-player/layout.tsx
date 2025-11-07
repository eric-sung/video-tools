import { Metadata } from 'next';
import { routesMetadata } from '../metadata';
import { generatePageMetadata } from '../lib/generate-metadata';

export const metadata: Metadata = generatePageMetadata(routesMetadata['/stream-player']);

export default function StreamPlayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
