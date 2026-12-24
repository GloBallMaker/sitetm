// Google Analytics 4 — same property as the old tmlaw.com.ua, so traffic history stays continuous.
// Only the live site is measured, not local builds or the host's preview addresses.
const LIVE_HOSTS = ['tmlaw.com.ua', 'www.tmlaw.com.ua'];
const GA_ID: string = import.meta.env.VITE_GA_ID ?? 'G-S7KX426SP';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function initAnalytics() {
  if (!LIVE_HOSTS.includes(window.location.hostname) || !GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  // Events queue in dataLayer meanwhile, so the page itself can load first.
  const load = () => document.head.appendChild(script);
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}

export function trackPageView() {
  window.gtag?.('event', 'page_view', {
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  window.gtag?.('event', name, params);
}
