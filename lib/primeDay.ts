// Amazon sale event config. Update these for each event (July Prime Day, October Big Deal Days,
// Black Friday Week) and the banner, callouts, and deals page all follow. Dates are checked in the
// browser, so promos turn themselves off after EVENT_END even if the site isn't rebuilt.
// The deals page keeps its /prime-day-notary-deals URL across events so it keeps its links and ranking.

export const PRIME_EVENT_NAME = 'Black Friday Week';
// Short name for headlines and link text ("Black Friday for Notaries", "What's worth buying for Black Friday").
export const PRIME_EVENT_SHORT_NAME = 'Black Friday';
export const PRIME_EVENT_DATES_LABEL = 'Nov 19–30';
// true for Prime Day / Big Deal Days (Prime-only deals); false for Black Friday (open to everyone).
export const PRIME_MEMBERS_ONLY = false;
// Bump when the deals page is refreshed for a new event (used for schema dateModified and the sitemap).
export const PRIME_DEALS_UPDATED = '2026-11-18';

// Promos start showing at PROMO_START and stop at EVENT_END (end of day Pacific).
// Use -07:00 for events during daylight time (Prime Day, October) and -08:00 for November.
export const PRIME_PROMO_START = new Date('2026-11-18T00:00:00-08:00');
export const PRIME_EVENT_START = new Date('2026-11-19T00:00:00-08:00');
export const PRIME_EVENT_END = new Date('2026-11-30T23:59:59-08:00');

export const PRIME_DEALS_PATH = '/prime-day-notary-deals';

// Prime membership signup (bounty-eligible). Swap in the exact bounty link from
// Associates Central > Promotions if it differs.
export const PRIME_SIGNUP_URL = 'https://www.amazon.com/amazonprime?tag=beardednotary-20';

export function isPrimePromoActive(now: Date = new Date()) {
  return now >= PRIME_PROMO_START && now <= PRIME_EVENT_END;
}

export function isPrimeEventLive(now: Date = new Date()) {
  return now >= PRIME_EVENT_START && now <= PRIME_EVENT_END;
}
