import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  type?: string;
  jsonLd?: Record<string, any>;
  noindex?: boolean;
}

export const SEO: React.FC<SEOProps> = ({ title, description, type = 'website', jsonLd, noindex }) => {
  useEffect(() => {
    document.title = title;

    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMetaTag('description', description);
    setMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:type', type, true);
    setMetaTag('og:site_name', 'La Falescale - Gîte à Yvoire', true);

    const baseWebSiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "La Falescale - Gîte à Yvoire",
      "url": window.location.origin
    };

    const finalJsonLd = jsonLd ? [baseWebSiteSchema, jsonLd] : baseWebSiteSchema;

    let script = document.querySelector('script[id="seo-jsonld"]');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', 'seo-jsonld');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(finalJsonLd);
  }, [title, description, type, jsonLd]);

  return null;
};
