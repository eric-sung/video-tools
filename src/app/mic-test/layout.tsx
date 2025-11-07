import { Metadata } from 'next';
import { routesMetadata } from '../metadata';
import { generatePageMetadata } from '../lib/generate-metadata';

export const metadata: Metadata = generatePageMetadata(routesMetadata['/mic-test']);

export default function MicTestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
