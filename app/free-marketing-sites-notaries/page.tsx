import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSignupCta from '../../components/ArticleSignupCta';
import AffiliateDisclosure from '../../components/AffiliateDisclosure';
import ArticleHeader from '../../components/ArticleHeader';
import AuthorByline from '../../components/AuthorByline';
import JsonLd from '../../components/JsonLd';
import ListingDirectory from '../../components/ListingDirectory';
import { LISTINGS_CHECKED, listingSites } from '../../lib/listingSites';
import { buildArticleSchema, buildBreadcrumbSchema, buildItemListSchema, getAbsoluteUrl } from '../../lib/schema';

const TITLE = 'Where to List Your Notary Business: Free Sites and Directories (2026)';
const DESCRIPTION =
  'Compare 17 places to list your notary business, 13 with a free listing. See the cost, screening rules, and who searches each one, from Google to notary directories.';

export const metadata: Metadata = {
  title: `${TITLE} | The Bearded Notary`,
  description: DESCRIPTION,
  alternates: {
    canonical: '/free-marketing-sites-notaries',
  },
  openGraph: {
    title: TITLE,
    description: 'Free and paid places to list your notary business, compared by cost, screening, and who searches them.',
    images: ['/images/bearded-notary-logo.png'],
  },
};

export default function FreeMarketingSitesNotaries() {
  const articleSchema = buildArticleSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: '/free-marketing-sites-notaries',
    image: '/images/bearded-notary-logo.png',
    dateModified: '2026-12-25',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: getAbsoluteUrl('/') },
    { name: 'Where to List Your Notary Business', url: getAbsoluteUrl('/free-marketing-sites-notaries') },
  ]);

  const listSchema = buildItemListSchema({
    title: 'Places to list a notary business',
    path: '/free-marketing-sites-notaries',
    items: listingSites.map((site) => ({ name: site.name, url: site.url })),
  });

  return (
    <div className="min-h-screen bg-white">
      <ArticleHeader title="Where to List Your Notary Business (2026)" eyebrow="Updated December 2026" />

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <JsonLd data={[articleSchema, breadcrumbSchema, listSchema]} />
        
        <div className="prose prose-lg max-w-none">
          <AffiliateDisclosure className="mb-8" />
          
          <p className="text-xl text-gray-700 mb-8 font-semibold">
            You've invested in your notary commission, gotten your <Link href="/mobile-notary-supplies" className="text-notary-gold hover:underline">supplies</Link>, and maybe even <Link href="/why-now-is-perfect-time-loan-signing-agent" className="text-notary-gold hover:underline">completed loan signing training</Link>. Now you need clients who can find you. Compare {listingSites.length} places to get listed, most of them free, and start with the five marked &ldquo;Start here.&rdquo;
          </p>

          <div className="bg-blue-50 border-2 border-blue-500 p-6 mb-8 rounded">
            <p className="text-gray-800">
              <strong>Before the calls start coming in:</strong> make sure you can actually handle the job once you land it.
              Most title companies expect dual-tray printing for mixed letter/legal packages — see the{' '}
              <Link href="/best-printers-for-notaries" className="text-notary-gold hover:underline font-semibold">
                best printer for notaries guide
              </Link>{' '}
              and the{' '}
              <Link href="/best-scanners-for-notaries" className="text-notary-gold hover:underline font-semibold">
                best scanner for notaries guide
              </Link>{' '}
              if your setup isn't ready yet.
            </p>
          </div>

          <p className="text-gray-700 mb-8">
            Once your listings are live, the next step is knowing{' '}
            <Link href="/target-industries-for-notaries" className="text-notary-gold hover:underline">
              which industries to target
            </Link>{' '}
            and making sure your{' '}
            <Link href="/how-much-to-charge-mobile-notary" className="text-notary-gold hover:underline">
              pricing
            </Link>{' '}
            reflects the value of mobile service.
          </p>

          <AuthorByline className="mb-8" />

          {/* NAP Consistency Section */}
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-8">
            <h3 className="text-xl font-bold text-notary-navy mb-3">Critical: NAP Consistency</h3>
            <p className="text-gray-800 mb-3">
              Before listing your business anywhere, decide on your <strong>NAP</strong> (Name, Address, Phone) and use it consistently across ALL platforms:
            </p>
            <ul className="space-y-2 text-gray-800">
              <li><strong>Name:</strong> "Ray's Mobile Notary" or "Ray Rodriguez, Mobile Notary" - pick one format</li>
              <li><strong>Address:</strong> If home-based, use your city/ZIP. If you have an office, use exact address</li>
              <li><strong>Phone:</strong> Use the SAME number everywhere (including area code format)</li>
            </ul>
            <p className="text-gray-800 mt-3">
              Google and search engines use NAP to verify your business legitimacy. Inconsistent information confuses them and hurts your local SEO rankings.
            </p>
            <p className="text-gray-800 mt-3">
              Use one business email everywhere too. If you are still setting that up, start with the <Link href="/business-email-for-notaries" className="text-notary-gold hover:underline">business email for notaries guide</Link>.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-4">Notary Listing Sites and Directories</h2>
          <p className="text-gray-700 mb-4">
            Filter by cost or by who you want to reach. Check off each place as you finish it, and this page will remember
            on this device.
          </p>

          <ListingDirectory />

          <p className="text-sm text-gray-600 mb-8">
            Prices and rules checked {LISTINGS_CHECKED}. They change, so confirm on each site before you pay. No site paid
            to be on this list.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Skip or Double-Check These</h2>
          <ul className="space-y-3 text-gray-700 mb-8">
            <li>
              <strong>123notary.com:</strong> a long-running signing agent directory, but the site wouldn&apos;t load when we
              checked. Make sure it works, and ask what a listing costs now, before you sign up.
            </li>
            <li>
              <strong>Apple Maps:</strong> Apple&apos;s rules say a mobile business the public can&apos;t visit doesn&apos;t
              qualify as a location. It&apos;s worth adding if you have an office customers can walk into.
            </li>
            <li>
              <strong>Any directory that calls you first:</strong> ask how many notary searches it gets in your ZIP code, and
              whether you can cancel. If they can&apos;t answer, keep your money.
            </li>
          </ul>

          <p className="text-gray-700 mb-8">
            Want more places to look? See the{' '}
            <Link href="/notary-business-resources" className="text-notary-gold hover:underline">
              85+ notary business resources
            </Link>
            . Before the calls start, make a{' '}
            <Link href="/notary-price-list-maker" className="text-notary-gold hover:underline">
              price list you can send customers
            </Link>
            .
          </p>

          {/* Implementation Strategy */}
          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Your 30-Day Implementation Plan</h2>

          <div className="space-y-6 mb-8">
            <div className="border-l-4 border-notary-gold pl-6">
              <h4 className="text-xl font-bold text-notary-navy mb-2">Week 1: Foundation (3-4 hours)</h4>
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li>Finalize your NAP (Name, Address, Phone)</li>
                <li>Take professional photos (headshot, workspace, stamp/journal)</li>
                <li>Write your business description (50-150 words)</li>
                <li>Create Google Business Profile (#1 priority!)</li>
              </ul>
            </div>

            <div className="border-l-4 border-notary-gold pl-6">
              <h4 className="text-xl font-bold text-notary-navy mb-2">Week 2: Major Platforms (2-3 hours)</h4>
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li>Yelp business listing</li>
                <li>Facebook Business Page</li>
                <li>Bing Places</li>
              </ul>
            </div>

            <div className="border-l-4 border-notary-gold pl-6">
              <h4 className="text-xl font-bold text-notary-navy mb-2">Week 3: Local & Niche (2 hours)</h4>
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li>Nextdoor Business</li>
                <li>LinkedIn Company Page</li>
                <li>Visit your local chamber of commerce</li>
              </ul>
            </div>

            <div className="border-l-4 border-notary-gold pl-6">
              <h4 className="text-xl font-bold text-notary-navy mb-2">Week 4: Complete & Optimize (1-2 hours)</h4>
              <ul className="list-disc pl-6 space-y-1 text-gray-700">
                <li>American Association of Notaries, MobileNotaryNet, Notary Cafe, Notary Rotary</li>
                <li>Snapdocs, if you take loan signings</li>
                <li>Double-check that your business name, address, and phone number match across all sites</li>
                <li>Add photos to every listing</li>
              </ul>
            </div>
          </div>

          {/* Training CTA */}
          <div className="bg-gradient-to-r from-notary-navy to-blue-900 text-white p-8 my-12 rounded">
            <h3 className="text-2xl font-bold mb-4">Thinking About Loan Signing Work?</h3>
            <p className="text-lg mb-6">
              Listings are just the first step. If you want to move into loan signing work, it helps to understand how closings work, what title companies expect, and how to handle the documents cleanly.
            </p>
            <p className="text-lg mb-6">
              <strong>Loan Signing System</strong> teaches you everything from finding your first signing to handling loan signing work with more confidence. Graduates report landing signings within weeks of certification.
            </p>
            <a 
              href="https://www.loansigningsystem.com/?afmc=x5"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-block bg-notary-navy text-white px-8 py-4 font-bold text-lg hover:bg-opacity-90 transition shadow-lg"
            >
              See Loan Signing System
            </a>
          </div>

          {/* Maintenance Tips */}
          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Maintaining Your Listings (Ongoing)</h2>

          <p className="text-gray-700 mb-6">
            Don't "set it and forget it." Active listings usually stay more accurate, visible, and useful:
          </p>

          <div className="bg-gray-50 p-6 mb-8">
            <ul className="space-y-3 text-gray-700">
              <li><strong>Weekly:</strong> Post to Google Business Profile (updates, photos, offers)</li>
              <li><strong>Monthly:</strong> Check all listings for accuracy, respond to reviews</li>
              <li><strong>Quarterly:</strong> Update photos, refresh business description</li>
              <li><strong>After each signing:</strong> Ask for a Google review by text (Yelp doesn't want businesses asking)</li>
              <li><strong>If you change phone/hours:</strong> Update every site right away</li>
            </ul>
          </div>

          <p className="text-gray-700 mb-8">
            Old hours or a wrong phone number can cost you the job, so a few minutes of upkeep is worth it.
          </p>

          <ArticleSignupCta source="free-marketing-sites-article" />

          {/* Related Resources */}
          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-2xl font-bold text-notary-navy mb-6">Next Steps to Grow Your Notary Business:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/notary-business-resources" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">85+ Notary Business Resources</h4>
                <p className="text-gray-600 text-sm">Associations, training, supplies, and more places to market</p>
              </Link>
              <Link href="/target-industries-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Target Industries for Notaries</h4>
                <p className="text-gray-600 text-sm">Where to find your best clients and build steady income</p>
              </Link>
              <Link href="/mobile-notary-supplies" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Mobile Notary Supplies Checklist</h4>
                <p className="text-gray-600 text-sm">Everything you need to look professional at signings</p>
              </Link>
              <Link href="/why-now-is-perfect-time-loan-signing-agent" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Why 2026 Is Still a Good Time for Loan Signing Agents</h4>
                <p className="text-gray-600 text-sm">Market analysis and how to get started</p>
              </Link>
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}


