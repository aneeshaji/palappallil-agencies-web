/**
 * Lightweight, privacy-friendly analytics bridge.
 *
 * Every event is pushed to `window.dataLayer` (Google Tag Manager compatible)
 * and forwarded to GA4 when `VITE_GA_MEASUREMENT_ID` is configured. When no
 * measurement ID is set the helpers stay silent — no third-party script loads.
 */

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
const IS_DEV = Boolean(import.meta.env.DEV);

function ensureDataLayer() {
  if (typeof window === 'undefined') return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function isAnalyticsEnabled() {
  return Boolean(GA_ID);
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
  ensureDataLayer();
  if (!GA_ID || document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.async = true;
  script.id = 'ga4-script';
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);

  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
}

export function trackEvent(name, params = {}) {
  if (!name) return;
  ensureDataLayer().push({ event: name, ...params });

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
  if (IS_DEV) {
    // Helpful while testing forms locally; silent in production builds.
    console.debug('[analytics]', name, params);
  }
}

export function trackPageView(path) {
  if (typeof window === 'undefined') return;
  trackEvent('page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}
