/**
 * Google Analytics 4 (property 571451579, stream "Website").
 *
 * - Loads only on the production hosts, after the page is idle, so it never
 *   competes with the LCP image or counts dev/preview traffic.
 * - Page views (including client-side navigations) come from GA4 Enhanced
 *   measurement; this file only adds lead events.
 * - No personal data is ever sent: no names, phone numbers, messages or form
 *   text. Events carry the page path and a coarse intent label only.
 * - UTM parameters on landing URLs are read by GA4 itself; canonical tags
 *   stay clean because they are built from the path, not the query.
 *
 * Events (key events in GA4 Admin):
 *   whatsapp_click  click on any wa.me / api.whatsapp.com link
 *   phone_click     click on any tel: link
 *   quote_request   quote (proposal) form submitted after validation
 *   generate_lead   any contact or quote form submitted after validation
 * The tag is injected once per page load (guarded by `started`).
 */
export const GA_MEASUREMENT_ID = "G-4WNDDRY7FQ";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const PROD_HOST = /(^|\.)anayatevent\.com$/;

/** Coarse page intent, so menu / wedding / corporate leads can be split in reports. */
export function pageIntent(path: string): string {
  const p = path.toLowerCase();
  if (p.startsWith("/menu")) return "menu";
  if (/corporate|conference|annual/.test(p)) return "corporate";
  if (/wedding|mehndi|barat|walima|nikah|rukhsati/.test(p)) return "wedding";
  if (/catering|bbq|menu/.test(p)) return "catering";
  if (/birthday|private|party/.test(p)) return "private";
  if (p.startsWith("/areas") || p.endsWith("-lahore")) return "area";
  if (p === "/contact") return "contact";
  return "general";
}

export function track(name: string, params: Params = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  const path = window.location.pathname;
  window.gtag("event", name, { page_path: path, intent: pageIntent(path), ...params });
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) track("phone_click");
  else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click");
}

let started = false;

export function initAnalytics() {
  if (started || typeof window === "undefined") return;
  if (!PROD_HOST.test(window.location.hostname)) return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the Arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });

  document.addEventListener("click", onClick, { capture: true });

  const load = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(s);
  };
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => void })
    .requestIdleCallback;
  if (idle) idle(load, { timeout: 3500 });
  else setTimeout(load, 2000);
}
