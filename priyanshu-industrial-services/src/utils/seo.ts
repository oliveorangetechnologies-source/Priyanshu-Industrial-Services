import { ASSET_IMAGES, COMPANY } from '../data/company';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export function getCanonicalBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://www.priyanshuindustrial.example';
}

export function buildOrganizationSchema(baseUrl: string) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: COMPANY.legalName,
    url: baseUrl,
    foundingDate: String(COMPANY.establishedYear),
    description:
      'Industrial fire safety, fire protection systems, equipment supply, system maintenance, Annual Maintenance Contracts (AMC), fire safety training and industrial safety manpower services across Bharuch and Gujarat, India.',
    areaServed: {
      '@type': 'State',
      name: 'Gujarat',
      containedInPlace: {
        '@type': 'Country',
        name: 'India',
      },
    },
    address: {
      '@type': 'PostalAddress',
      ...(COMPANY.headquarters.isAddressConfirmed
        ? {
            streetAddress: COMPANY.headquarters.streetAddress,
            postalCode: COMPANY.headquarters.postalCode,
          }
        : {}),
      addressLocality: COMPANY.headquarters.city,
      addressRegion: COMPANY.headquarters.state,
      addressCountry: COMPANY.headquarters.countryCode,
    },
  };

  if (COMPANY.contact.isPhoneConfirmed || COMPANY.contact.isContactConfirmed) {
    schema.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: COMPANY.contact.phoneDisplay,
      ...(COMPANY.contact.isContactConfirmed ? { email: COMPANY.contact.emailDisplay } : {}),
      areaServed: 'IN-GJ',
      availableLanguage: ['English', 'Gujarati', 'Hindi'],
    };
  }

  return schema;
}

export function buildLocalBusinessSchema(baseUrl: string) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${baseUrl}/#localbusiness`,
    name: COMPANY.legalName,
    url: baseUrl,
    image: `${baseUrl}${ASSET_IMAGES.heroFallback}`,
    description: COMPANY.positioning,
    foundingDate: String(COMPANY.establishedYear),
    address: {
      '@type': 'PostalAddress',
      ...(COMPANY.headquarters.isAddressConfirmed
        ? {
            streetAddress: COMPANY.headquarters.streetAddress,
            postalCode: COMPANY.headquarters.postalCode,
          }
        : {}),
      addressLocality: COMPANY.headquarters.city,
      addressRegion: COMPANY.headquarters.state,
      addressCountry: COMPANY.headquarters.countryCode,
    },
    areaServed: COMPANY.industrialCorridors.map((c) => ({
      '@type': 'City',
      name: `${c.name}, Gujarat`,
    })),
    knowsAbout: [
      'Industrial Fire Safety Equipment Supply',
      'Fire Extinguisher Refilling and Hydraulic Pressure Testing',
      'Fire Hydrant and Sprinkler System Maintenance',
      'Deluge Valve and Foam Flooding System Maintenance',
      'Fire Safety Annual Maintenance Contracts (AMC)',
      'Industrial Fire Safety Training and Mock Drills',
      'Industrial Firefighting and Safety Manpower',
    ],
  };

  if (COMPANY.contact.isPhoneConfirmed) {
    schema.telephone = COMPANY.contact.phoneDisplay;
  }
  if (COMPANY.contact.isContactConfirmed) {
    schema.email = COMPANY.contact.emailDisplay;
  }

  return schema;
}

export function buildWebsiteSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: COMPANY.legalName,
    url: baseUrl,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(baseUrl: string, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildServiceSchema(
  baseUrl: string,
  params: { name: string; description: string; path: string; serviceType: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${baseUrl}${params.path}`,
    provider: {
      '@id': `${baseUrl}/#organization`,
    },
    areaServed: {
      '@type': 'State',
      name: 'Gujarat',
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
