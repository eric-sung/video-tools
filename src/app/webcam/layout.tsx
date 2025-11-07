import { Metadata } from 'next';
import { routesMetadata } from '../metadata';
import { generatePageMetadata } from '../lib/generate-metadata';

export const metadata: Metadata = generatePageMetadata(routesMetadata['/webcam']);

export default function WebcamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
