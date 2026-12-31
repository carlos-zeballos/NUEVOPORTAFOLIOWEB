import { tagWhatsAppLink } from "./source";

/** Google Analytics 4 ID of the "zebware.org" property. It is public: every visitor's browser gets it.
 *  VITE_GA_ID replaces it, and with an empty value nothing is loaded or sent. Off while developing. */
const GA_ID: string = import.meta.env.VITE_GA_ID ?? (import.meta.env.PROD ? "G-9ZBXWYJHFP" : "");

type Gtag = (...args: unknown[]) => void;
let gtag: Gtag | null = null;

export function trackEvent(name: string, params: Record<string, string> = {}) {
  gtag?.("event", name, { page_path: window.location.pathname, ...params });
}

function loadGoogleAnalytics() {
  if (!GA_ID || gtag) return;
  const scope = window as unknown as { dataLayer?: unknown[] };
  const dataLayer = (scope.dataLayer ??= []);
  // gtag.js only understands the raw `arguments` object, not an array.
  gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  gtag("js", new Date());
  gtag("config", GA_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.append(script);
}

export function initAnalytics() {
  loadGoogleAnalytics();
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link) return;
    if (link.href.startsWith("https://wa.me/")) {
      tagWhatsAppLink(link);
      trackEvent("whatsapp_click", { button: link.dataset.track ?? link.getAttribute("aria-label") ?? link.textContent?.trim() ?? "" });
    } else if (link.href.startsWith("mailto:")) trackEvent("email_click");
  }, { capture: true });
}
