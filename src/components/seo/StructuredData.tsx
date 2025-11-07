import { siteMetadata } from '@/app/metadata';

interface Tool {
  name: string;
  description: string;
  url: string;
  image?: string;
}

export function StructuredData({ tools }: { tools: Tool[] }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": siteMetadata.siteName,
    "description": siteMetadata.description,
    "url": siteMetadata.siteUrl,
    "applicationCategory": "Multimedia",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "hasPart": tools.map(tool => ({
      "@type": "SoftwareApplication",
      "name": tool.name,
      "description": tool.description,
      "applicationCategory": "Multimedia",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      ...(tool.image && { "image": tool.image })
    })),
    "creator": {
      "@type": "Organization",
      "name": siteMetadata.siteName,
      "url": siteMetadata.siteUrl
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
