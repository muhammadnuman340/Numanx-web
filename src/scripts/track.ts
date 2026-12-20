// Click tracking from data-track attributes.
// Cloudflare Web Analytics counts page views only; it has no custom events.
// Events are sent to Cloudflare Zaraz (zaraz.track) when Zaraz is turned on for the
// domain. Without Zaraz they go nowhere, but the markup is ready.
//
//   <a data-track="wa-hero">           → event "wa-hero"
//   <a data-track="package-business">  → event "package-business"

declare global {
  interface Window {
    zaraz?: { track: (name: string, props?: Record<string, unknown>) => void };
  }
}

export function track(name: string, props: Record<string, unknown> = {}) {
  try {
    window.zaraz?.track(name, { page: location.pathname, ...props });
  } catch {
    /* never break the page for analytics */
  }
}

document.addEventListener(
  'click',
  (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (el) track(el.dataset.track!, { label: el.textContent?.trim().slice(0, 60), ...(el.dataset.demo ? { demo: el.dataset.demo } : {}) });
  },
  { passive: true },
);
