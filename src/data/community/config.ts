export const WHOP_COMMUNITY_URL =
  'https://whop.com/clockout-59ae/clockout-local-business-owners-10';

export const ALLOWED_UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type AllowedUtmKey = (typeof ALLOWED_UTM_PARAMS)[number];

export type UtmParams = Partial<Record<AllowedUtmKey, string>>;

const MAX_UTM_VALUE_LENGTH = 120;

/**
 * Extracts only the five explicitly approved UTM parameters from a query string.
 * Arbitrary query parameters, tokens, secrets, and personal identifiers are discarded.
 */
export function extractAllowedUtms(search: string): UtmParams {
  if (!search) return {};
  try {
    const params = new URLSearchParams(search);
    const extracted: UtmParams = {};

    for (const key of ALLOWED_UTM_PARAMS) {
      const raw = params.get(key);
      if (!raw) continue;
      const cleaned = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim();
      if (!cleaned) continue;
      extracted[key] = cleaned.slice(0, MAX_UTM_VALUE_LENGTH);
    }

    return extracted;
  } catch {
    return {};
  }
}

/**
 * Safely constructs the Whop membership URL while preserving only approved UTM parameters.
 */
export function buildWhopJoinUrl(search?: string): string {
  if (!search) return WHOP_COMMUNITY_URL;
  const utms = extractAllowedUtms(search);
  const entries = Object.entries(utms) as [AllowedUtmKey, string][];
  if (entries.length === 0) return WHOP_COMMUNITY_URL;

  try {
    const target = new URL(WHOP_COMMUNITY_URL);
    for (const [key, value] of entries) {
      target.searchParams.set(key, value);
    }
    return target.toString();
  } catch {
    return WHOP_COMMUNITY_URL;
  }
}

export interface ViewportVerticalBounds {
  top: number;
  bottom: number;
}

export interface StickyCtaGeometry {
  heroBottom: number;
  finalTop: number;
  viewportHeight: number;
  midCtaBounds?: readonly ViewportVerticalBounds[];
}

/**
 * Pure visibility predicate for the mobile sticky CTA.
 * - Shows only after the hero CTA sentinel has scrolled completely above the viewport (`heroBottom < 0`).
 * - Hides whenever an in-page primary CTA sentinel is visible within the active viewport (`top < viewportHeight * 0.96 && bottom > 8`)
 *   so mobile visitors never see two competing primary cobalt CTAs stacked on screen.
 * - Hides once the Final CTA enters the lower 92% of the viewport (`finalTop <= viewportHeight * 0.92`)
 *   AND stays hidden even if the visitor scrolls further down into the footer (`finalTop < 0`).
 */
export function computeStickyCtaVisibility({
  heroBottom,
  finalTop,
  viewportHeight,
  midCtaBounds = [],
}: StickyCtaGeometry): boolean {
  if (viewportHeight <= 0) return false;
  const heroPassed = heroBottom < 0;
  if (!heroPassed) return false;

  const finalOrFooterReached = finalTop <= viewportHeight * 0.92;
  if (finalOrFooterReached) return false;

  const midCtaVisible = midCtaBounds.some(
    (rect) => rect.top < viewportHeight * 0.96 && rect.bottom > 8
  );
  return !midCtaVisible;
}
