import { Metadata } from 'next';
import { routesMetadata } from '../metadata';
import { generatePageMetadata } from '../lib/generate-metadata';

export const metadata: Metadata = generatePageMetadata(routesMetadata['/compressor']);

export default function CompressorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
