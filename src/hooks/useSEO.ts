import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  jsonLd?: Record<string, any>;
}

export function useSEO({ title, description, keywords, jsonLd }: SEOProps) {
  useEffect(() => {
    // Set title
    document.title = title;

    // Helper to set or create meta tags
    const setMetaTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Set description
    setMetaTag('description', description);

    // Set keywords if provided
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // Set JSON-LD if provided
    if (jsonLd) {
      let script = document.querySelector('script[data-type="seo-json-ld"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-type', 'seo-json-ld');
        document.head.appendChild(script);
      }
      script.innerHTML = JSON.stringify(jsonLd);
    } else {
      const script = document.querySelector('script[data-type="seo-json-ld"]');
      if (script) {
        script.remove();
      }
    }
  }, [title, description, keywords, jsonLd]);
}
