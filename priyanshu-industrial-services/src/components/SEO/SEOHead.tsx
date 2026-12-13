import { useEffect } from 'react';
import { ASSET_IMAGES } from '../../data/company';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  getCanonicalBaseUrl,
  type SEOConfig,
} from '../../utils/seo';
import { trackPageView } from '../../utils/analytics';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export default function SEOHead({
  title,
  description,
  path,
  ogImage = ASSET_IMAGES.heroFallback,
  ogType = 'website',
  noIndex = false,
  breadcrumbs,
  schema,
}: SEOConfig) {
  useEffect(() => {
    const baseUrl = getCanonicalBaseUrl();
    const canonicalUrl = `${baseUrl}${path === '/' ? '/' : path}`;
    const fullOgImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    // OpenGraph
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', fullOgImage);
    upsertMeta('property', 'og:site_name', 'Priyanshu Industrial Services');

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', fullOgImage);

    // JSON-LD Structured Data (verified business details only)
    const graph: Record<string, unknown>[] = [
      buildOrganizationSchema(baseUrl),
      buildLocalBusinessSchema(baseUrl),
      buildWebsiteSchema(baseUrl),
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push(buildBreadcrumbSchema(baseUrl, breadcrumbs));
    }

    if (schema) {
      if (Array.isArray(schema)) {
        graph.push(...schema);
      } else {
        graph.push(schema);
      }
    }

    const scriptId = 'pis-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(graph);

    trackPageView(path, title);
  }, [title, description, path, ogImage, ogType, noIndex, breadcrumbs, schema]);

  return null;
}
