// Single source of truth for which outbound links are affiliate/referral links.
// Used by AffiliateClickTracker (GA affiliate_click event) and affiliateRel() (rel="sponsored").
// Add a pattern here whenever a new affiliate program is linked from the site.
export const AFFILIATE_PATTERNS = [
  // Amazon Associates
  'amzn.to/',
  'amazon.com/',
  'business.amazon.com',
  'tag=beardednotary-20',
  // notary.net and the bit.ly short link used on the supplies page
  'ref=32597',
  'bit.ly/bearded20',
  // Loan Signing System
  'loansigningsystem.com/?afmc=',
  // CJ Affiliate click domains
  'dpbolvw.net/',
  'anrdoezrs.net/',
  'jdoqocy.com/',
  'tkqlhce.com/',
  'kqzyfj.com/',
  // QuickBooks partner link
  'cid=par_pim_',
  // Google Workspace referral
  'workspace.google.com/landing/partners/referral',
  // Proof (formerly Notarize) referral
  'app.proof.com/referral',
] as const;

export function isAffiliateUrl(href: string | undefined | null) {
  if (!href) return false;
  return AFFILIATE_PATTERNS.some((pattern) => href.includes(pattern));
}

// rel value for outbound links: Google asks for rel="sponsored" on paid/affiliate links.
export function affiliateRel(href: string | undefined | null) {
  return isAffiliateUrl(href) ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
}
