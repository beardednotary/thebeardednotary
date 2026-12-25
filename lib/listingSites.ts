// Where notaries can get listed. Facts were checked on the date below from each site's own pages
// unless the entry says otherwise. Leave a detail out rather than guess at it.
export const LISTINGS_CHECKED = 'December 25, 2026';

export type ListingCost = 'free' | 'free-plus' | 'paid';
export type ListingAudience = 'public' | 'signing' | 'referrals';

export type ListingSite = {
  slug: string;
  name: string;
  url: string;
  linkLabel: string;
  cost: ListingCost;
  price: string;
  audience: ListingAudience[];
  screening: string;
  needsScreening: boolean;
  notarySpecific: boolean;
  bestFor: string;
  goodToKnow: string;
  tips?: string[];
  startHere?: boolean;
};

export const listingSites: ListingSite[] = [
  {
    slug: 'google', name: 'Google Business Profile', url: 'https://business.google.com/', linkLabel: 'Set up your profile',
    cost: 'free', price: 'Free', audience: ['public'], screening: 'Google verifies the business', needsScreening: false, notarySpecific: false, startHere: true,
    bestFor: 'Showing up in Google Maps when someone nearby searches for a notary.',
    goodToKnow: "If customers don't come to your address, remove it from the profile and set a service area instead. You can add up to 20 areas.",
    tips: ['Choose Notary public as your category', 'List only the cities and ZIP codes you will really drive to', 'Add a headshot and photos of your stamp and journal', 'Ask happy customers for a Google review the same day'],
  },
  {
    slug: 'bing', name: 'Bing Places', url: 'https://www.bing.com/forbusiness/', linkLabel: 'Add your business',
    cost: 'free', price: 'Free', audience: ['public'], screening: 'Can carry over from Google', needsScreening: false, notarySpecific: false, startHere: true,
    bestFor: 'A second map listing with very little extra work.',
    goodToKnow: 'You can import your Google profile. Fix any mistakes on Google first, because they get copied too.',
  },
  {
    slug: 'yelp', name: 'Yelp', url: 'https://biz.yelp.com/claim', linkLabel: 'Claim your page',
    cost: 'free-plus', price: 'Free page; ads and upgrades cost extra', audience: ['public'], screening: 'None listed', needsScreening: false, notarySpecific: false, startHere: true,
    bestFor: 'Local customers who compare reviews before they call.',
    goodToKnow: "Yelp doesn't want businesses asking for reviews, so let those come on their own. You don't need to buy ads to have a page.",
    tips: ['Search for your business first, since a page may already exist', 'List your services: general notary, mobile, loan signings', 'Reply to every review, good or bad'],
  },
  {
    slug: 'nextdoor', name: 'Nextdoor', url: 'https://business.nextdoor.com/en-us/small-business', linkLabel: 'Claim your free page',
    cost: 'free-plus', price: 'Free page and posts; ads cost extra', audience: ['public'], screening: 'None listed', needsScreening: false, notarySpecific: false, startHere: true,
    bestFor: 'Neighbors asking each other who to call.',
    goodToKnow: 'Recommendations from neighbors matter more here than what you post about yourself.',
    tips: ['Ask satisfied local customers to recommend you', 'Post something useful, such as what ID to bring'],
  },
  {
    slug: 'aan-locator', name: 'American Association of Notaries Locator', url: 'https://www.notarypublicstamps.com/notary-near-me/', linkLabel: 'See listing options',
    cost: 'free-plus', price: 'Free; premium $19 a year', audience: ['public'], screening: 'Not needed for the free listing', needsScreening: false, notarySpecific: true, startHere: true,
    bestFor: 'A free listing in a directory made only for notaries.',
    goodToKnow: 'The free listing has your name, phone, a short description, and a contact form. Premium can show your verified commission, E&O, and background check.',
  },
  {
    slug: 'mobilenotarynet', name: 'MobileNotaryNet', url: 'https://www.mobilenotarynet.com/join', linkLabel: 'Compare plans',
    cost: 'free-plus', price: 'Free; paid plans $49 or $129 a year', audience: ['public'], screening: 'None described', needsScreening: false, notarySpecific: true,
    bestFor: 'Another free mobile notary listing.',
    goodToKnow: 'Start with the free plan and see if it sends you anyone before you pay.',
  },
  {
    slug: 'notary-cafe', name: 'Notary Cafe', url: 'https://www.notarycafe.com/plan-and-pricing', linkLabel: 'See plans',
    cost: 'free-plus', price: 'Free; Pro $5 a month or $36 a year', audience: ['signing', 'public'], screening: 'Not required', needsScreening: false, notarySpecific: true,
    bestFor: 'Signing agents who want signing companies to find them.',
    goodToKnow: 'The free profile is shown to signing services only. You need Pro to appear in the public search.',
  },
  {
    slug: 'notary-rotary', name: 'Notary Rotary', url: 'https://www.notaryrotary.com/', linkLabel: 'Visit the site',
    cost: 'free-plus', price: 'Free basic; Premier $79 to $139 a year', audience: ['signing', 'public'], screening: 'Background check sold separately ($49)', needsScreening: false, notarySpecific: true,
    bestFor: 'Signing agents, plus its Find a Notary search.',
    goodToKnow: "Before you count on the free membership, confirm where it appears in search. The site doesn't make that clear.",
  },
  {
    slug: 'snapdocs', name: 'Snapdocs', url: 'https://www.snapdocs.com/join-notary-network', linkLabel: 'Join the network',
    cost: 'free', price: 'Free to join', audience: ['signing'], screening: 'Background check and insurance to become Verified', needsScreening: true, notarySpecific: true,
    bestFor: 'Getting loan signing orders from title and signing companies.',
    goodToKnow: "This is a work platform, not a public directory. Check what each order really pays before you accept it.",
  },
  {
    slug: 'signingagent', name: 'SigningAgent.com', url: 'https://www.signingagent.com/', linkLabel: 'Visit the site',
    cost: 'paid', price: 'Comes with NNA screening or certification', audience: ['signing'], screening: 'NNA background screening required', needsScreening: true, notarySpecific: true,
    bestFor: 'Signing agents who already need the NNA screening for loan work.',
    goodToKnow: 'Run by the National Notary Association. Listings last one year, and NNA-certified agents show first.',
  },
  {
    slug: 'findanotary', name: 'FindaNotary.com', url: 'https://www.nationalnotary.org/findanotary', linkLabel: 'See current pricing',
    cost: 'paid', price: '$99 a year, or $184 with screening ($279 in New York)', audience: ['public'], screening: 'NNA background screening required every year', needsScreening: true, notarySpecific: true,
    bestFor: 'General notary work, if you already have a current NNA screening.',
    goodToKnow: 'This is separate from SigningAgent.com. Get your free listings working before you pay for this one.',
  },
  {
    slug: 'thumbtack', name: 'Thumbtack', url: 'https://www.thumbtack.com/pro', linkLabel: 'See how it works',
    cost: 'paid', price: 'Free to join; you pay for leads', audience: ['public'], screening: 'Not stated on the signup page', needsScreening: false, notarySpecific: false,
    bestFor: 'Customers who are ready to book now.',
    goodToKnow: 'Set a small budget first. A lead can cost you money even if you never get the job, and small notary jobs leave little room for that.',
  },
  {
    slug: 'facebook', name: 'Facebook Page', url: 'https://www.facebook.com/pages/create', linkLabel: 'Create a page',
    cost: 'free-plus', price: 'Free; ads cost extra', audience: ['public', 'referrals'], screening: 'None', needsScreening: false, notarySpecific: false,
    bestFor: 'A place to send people who look you up.',
    goodToKnow: 'Keep it separate from your personal profile, and turn on messages so customers can reach you.',
    tips: ['Join local community and small business groups', 'Read each group\'s rules before you post a link'],
  },
  {
    slug: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/setup/new/', linkLabel: 'Create a company page',
    cost: 'free-plus', price: 'Free; paid upgrades available', audience: ['referrals'], screening: 'None', needsScreening: false, notarySpecific: false,
    bestFor: 'Meeting law offices, title officers, and real estate agents.',
    goodToKnow: 'Your personal profile does most of the work. Fill that in before you make a company page.',
    tips: ['Connect with local attorneys, escrow and title officers, and agents', 'Never post photos or details from a signing'],
  },
  {
    slug: 'alignable', name: 'Alignable', url: 'https://www.alignable.com/', linkLabel: 'Visit the site',
    cost: 'free-plus', price: 'Free; paid from $23 a month', audience: ['referrals'], screening: 'None listed', needsScreening: false, notarySpecific: false,
    bestFor: 'Trading referrals with other local business owners.',
    goodToKnow: "Customers don't search here for a notary. It only pays off if you take part.",
  },
  {
    slug: 'chamber', name: 'Your local chamber of commerce', url: 'https://www.uschamber.com/co/chambers', linkLabel: 'Find your chamber',
    cost: 'paid', price: 'Dues vary by chamber', audience: ['referrals', 'public'], screening: 'Membership', needsScreening: false, notarySpecific: false,
    bestFor: 'Meeting local businesses in person.',
    goodToKnow: 'Go to an event as a guest before you pay dues, and ask whether another notary is already a member.',
  },
  {
    slug: 'yellow-pages', name: 'Yellow Pages', url: 'https://www.yellowpages.com/', linkLabel: 'Visit the site',
    cost: 'free-plus', price: 'Free basic listing', audience: ['public'], screening: 'Phone verification', needsScreening: false, notarySpecific: false,
    bestFor: 'One more place that shows the same name and phone number.',
    goodToKnow: 'Some business owners report sales calls after they sign up. Do this one last.',
  },
];
