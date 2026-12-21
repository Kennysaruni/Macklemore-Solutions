import { useEffect } from "react";

const SITE_NAME = "Macklemore Solutions";
const SITE_URL = "https://macklemoresolutions.com";
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=85";

export interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article" | "product";
  image?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(
  selector: string,
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function SeoHead({
  title,
  description,
  path = "/",
  type = "website",
  image = DEFAULT_IMAGE,
  jsonLd,
}: SeoHeadProps) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = fullTitle;

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description
    );
    setMetaTag('meta[property="og:type"]', "property", "og:type", type);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[property="og:image"]', "property", "og:image", image);
    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description
    );

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const existingScripts = document.head.querySelectorAll(
      'script[data-seo-head="true"]'
    );
    existingScripts.forEach((node) => node.remove());

    if (jsonLdString) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-head", "true");
      script.textContent = jsonLdString;
      document.head.appendChild(script);
    }

    return () => {
      const scripts = document.head.querySelectorAll(
        'script[data-seo-head="true"]'
      );
      scripts.forEach((node) => node.remove());
    };
  }, [fullTitle, description, canonicalUrl, type, image, jsonLdString]);

  return null;
}

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Macklemore Solutions",
  url: SITE_URL,
  email: "info@macklemoresolutions.com",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-901-608-2508",
      contactType: "sales",
      areaServed: "US",
    },
    {
      "@type": "ContactPoint",
      telephone: "+1-437-431-6340",
      contactType: "sales",
      areaServed: "CA",
    },
    {
      "@type": "ContactPoint",
      telephone: "+234-816-269-8778",
      contactType: "sales",
      areaServed: "NG",
    },
  ],
};
