/**
 * Calendly booking URLs for Centennial Hills (buyer-angle site).
 * The calendly-fub-worker labels leads "Calendly - <utm_source>" with no
 * repo-name map, so utm_source must be the site's domain, not the repo name.
 */

export type CalendlyEvent = "buyer-consultation-30-min" | "listing-consultation";

const CALENDLY_BASE = "https://calendly.com/drjanduffy";
const UTM_SOURCE = "centennialhillshomesforsale.com";

export function calendlyUrl(
  event: CalendlyEvent,
  content: string,
  medium = "website",
): string {
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    utm_source: UTM_SOURCE,
    utm_medium: medium,
    utm_content: content,
  });
  return `${CALENDLY_BASE}/${event}?${params.toString()}`;
}

export const BUYER_CONSULT_LABEL = "Book a Centennial Hills buyer consultation";
