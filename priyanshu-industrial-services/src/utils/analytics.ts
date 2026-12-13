/**
 * Conversion & Analytics integration module.
 * Reads configuration exclusively from Vite public env variables.
 * Never injects scripts or fires events with fabricated tracking IDs.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export interface AnalyticsConfig {
  ga4Id: string;
  gtmId: string;
  googleAdsId: string;
  googleAdsQuoteLabel: string;
  metaPixelId: string;
}

export function getAnalyticsConfig(): AnalyticsConfig {
  return {
    ga4Id: (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim(),
    gtmId: (import.meta.env.VITE_GTM_CONTAINER_ID || '').trim(),
    googleAdsId: (import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID || '').trim(),
    googleAdsQuoteLabel: (import.meta.env.VITE_GOOGLE_ADS_QUOTE_LABEL || '').trim(),
    metaPixelId: (import.meta.env.VITE_META_PIXEL_ID || '').trim(),
  };
}

let initialized = false;

export function initializeAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const config = getAnalyticsConfig();

  // Google Search Console verification tag (only if configured)
  const gscCode = (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();
  if (gscCode && !document.querySelector('meta[name="google-site-verification"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-site-verification';
    meta.content = gscCode;
    document.head.appendChild(meta);
  }

  // Google Tag Manager (only if configured with valid GTM- format)
  if (/^GTM-[A-Z0-9]+$/i.test(config.gtmId)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(config.gtmId)}`;
    document.head.appendChild(script);
  }

  // Google Analytics 4 / Google Ads gtag (only if configured with valid G- or AW- ID)
  const primaryGtagId = /^G-[A-Z0-9]+$/i.test(config.ga4Id)
    ? config.ga4Id
    : /^AW-[A-Z0-9]+$/i.test(config.googleAdsId)
      ? config.googleAdsId
      : '';

  if (primaryGtagId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    if (/^G-[A-Z0-9]+$/i.test(config.ga4Id)) {
      window.gtag('config', config.ga4Id, { send_page_view: false });
    }
    if (/^AW-[A-Z0-9]+$/i.test(config.googleAdsId)) {
      window.gtag('config', config.googleAdsId);
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(script);
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  const config = getAnalyticsConfig();

  if (window.gtag && config.ga4Id) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }
  if (window.dataLayer && config.gtmId) {
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_path: path,
      page_title: title,
    });
  }
  if (window.fbq && config.metaPixelId) {
    window.fbq('track', 'PageView');
  }
}

export function trackConversionEvent(
  eventName: 'quote_submitted' | 'phone_click' | 'whatsapp_click' | 'email_click',
  payload: Record<string, string> = {},
): void {
  if (typeof window === 'undefined') return;
  const config = getAnalyticsConfig();

  if (window.gtag && config.ga4Id) {
    window.gtag('event', eventName, payload);
  }
  if (
    eventName === 'quote_submitted' &&
    window.gtag &&
    config.googleAdsId &&
    config.googleAdsQuoteLabel
  ) {
    window.gtag('event', 'conversion', {
      send_to: `${config.googleAdsId}/${config.googleAdsQuoteLabel}`,
    });
  }
  if (window.dataLayer && config.gtmId) {
    window.dataLayer.push({ event: eventName, ...payload });
  }
  if (window.fbq && config.metaPixelId && eventName === 'quote_submitted') {
    window.fbq('track', 'Lead', payload);
  }
}
