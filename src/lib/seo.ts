import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description?: string;
  canonicalPath?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const DEFAULT_DESCRIPTION =
  'Macklemore Solutions — Intelligent enterprise products and technology solutions designed to help businesses operate securely, efficiently and at scale.';

/**
 * Updates document title, meta description, canonical link, and optional JSON-LD structured data.
 */
export function usePageMeta({ title, description, canonicalPath, jsonLd }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes('Macklemore Solutions')
      ? title
      : `${title} | Macklemore Solutions`;
    document.title = fullTitle;

    const metaDescriptionText = description || DEFAULT_DESCRIPTION;
    let metaTag = document.querySelector('meta[name="description"]');
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('name', 'description');
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', metaDescriptionText);

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalPath) {
      const origin = window.location.origin;
      const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', `${origin}${normalizedPath}`);
    } else if (canonicalTag) {
      canonicalTag.remove();
    }

    const existingJsonLd = document.getElementById('macklemore-jsonld');
    if (existingJsonLd) {
      existingJsonLd.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'macklemore-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('macklemore-jsonld');
      if (script) {
        script.remove();
      }
    };
  }, [title, description, canonicalPath, jsonLd]);
}
