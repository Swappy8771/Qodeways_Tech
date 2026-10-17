import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Google Analytics 4 measurement ID (G-XXXXXXXXXX). Analytics stays off until it is set. */
const GA_ID = import.meta.env.VITE_GA_ID as string | undefined;

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer: unknown[]; gtag?: Gtag }
}

const loadGtag = () => {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // Page views are sent manually on every route change below.
  window.gtag('config', GA_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};

/** Sends a GA4 page_view for each page the visitor opens (the site is a single-page app). */
export const usePageViews = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!GA_ID) return;
    loadGtag();
    // Wait a tick so usePageTitle has set document.title for the new page.
    const id = setTimeout(() => {
      window.gtag?.('event', 'page_view', {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 0);
    return () => clearTimeout(id);
  }, [pathname]);
};

/** Records a GA4 event (no-op when analytics is off). */
export const trackEvent = (name: string, params?: Record<string, unknown>) => {
  window.gtag?.('event', name, params);
};
