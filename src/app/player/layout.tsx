import { Metadata } from 'next';
import { routesMetadata } from '../metadata';
import { generatePageMetadata } from '../lib/generate-metadata';

export const metadata: Metadata = generatePageMetadata(routesMetadata['/player']);

export default function PlayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
