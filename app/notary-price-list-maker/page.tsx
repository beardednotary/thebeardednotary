import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleHeader from '../../components/ArticleHeader';
import ArticleSignupCta from '../../components/ArticleSignupCta';
import AuthorByline from '../../components/AuthorByline';
import JsonLd from '../../components/JsonLd';
import PriceSheetMaker from '../../components/PriceSheetMaker';
import { limitedTravelStates } from '../../lib/priceSheet';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, getAbsoluteUrl } from '../../lib/schema';

const PATH = '/notary-price-list-maker';
const TITLE = 'Free Notary Price List Template & Quote Maker';
const DESCRIPTION =
  'Make a mobile notary price list or customer quote in a few minutes. Pick your state to fill in its maximum notary fees, set your own travel fees, then print it or save a PDF. Free, no signup.';

export const metadata: Metadata = {
  title: `${TITLE} | The Bearded Notary`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: "Fill in your state's notary fees, add your travel fees, and print a price list or customer quote.",
    images: ['/images/notary-pricing-guide-featured.png'],
  },
};

const faqs = [
  {
    question: 'What should a mobile notary price list include?',
    answer:
      'List the notary fee for each type of act (acknowledgment and jurat), your travel fee by distance, any extra charges such as evenings or hospital visits, and your phone number and service area. Keep the notary fee and the travel fee on separate lines.',
  },
  {
    question: 'Can I charge more than my state maximum?',
    answer:
      "Not for the notarial act itself. If your state sets a maximum, that is the most you can charge for it. Travel is a separate fee in most states, but some states limit that too, so check your state's notary handbook.",
  },
  {
    question: 'Should I show one total or separate the travel fee?',
    answer:
      'Show both. Itemize the notary fee and the travel fee, then give the total. Several states require the travel fee to be disclosed or listed separately, and customers have fewer questions when they can see what each charge is for.',
  },
  {
    question: 'Should I put my prices on my website?',
    answer:
      'It is your choice. Published prices cut down on calls from people who only want the cheapest option. If you would rather quote each job, post your state notary fee and a starting travel fee, and send a written quote for the rest.',
  },
  {
    question: 'Is my information saved?',
    answer:
      'Your business details and price list are saved in your own browser so they are there next time. They are not sent to this site. Customer quotes are not saved at all, so print or copy a quote before you close the page.',
  },
];

export default function NotaryPriceListMakerPage() {
  const articleSchema = buildArticleSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: '/images/notary-pricing-guide-featured.png',
    datePublished: '2026-12-25',
    dateModified: '2026-12-25',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: getAbsoluteUrl('/') },
    { name: 'Notary Price List Maker', url: getAbsoluteUrl(PATH) },
  ]);

  return (
    <div className="min-h-screen bg-white">
      <ArticleHeader title="Free Notary Price List and Quote Maker" eyebrow="New December 2026" />

      <article className="mx-auto max-w-5xl px-4 py-12">
        <JsonLd data={[articleSchema, breadcrumbSchema, buildFaqSchema(faqs)]} />

        <div className="prose prose-lg max-w-none">
          <p className="mb-8 text-xl font-semibold text-gray-700">
            &ldquo;How much do you charge?&rdquo; is easier to answer when you can send something. Make a clean price list
            for your website, texts, and appointments, or a written quote for one customer.
          </p>

          <AuthorByline className="mb-8" />

          <PriceSheetMaker />

          <h2 className="mb-6 mt-12 text-3xl font-bold text-notary-navy">Mobile Notary Price List Example</h2>
          <p className="mb-4 text-gray-700">
            Here is a simple list for a state with a $10 maximum and no limit on travel fees. The travel and extra charges
            are examples, not required rates.
          </p>
          <div className="mb-8 overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="bg-notary-navy text-white">
                  <th className="p-3">Service</th>
                  <th className="p-3">Price</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Acknowledgment', '$10 per signature'],
                  ['Jurat (sworn statement)', '$10 per signature'],
                  ['Travel, up to 10 miles', '$35 per trip'],
                  ['Travel, 11 to 20 miles', '$50 per trip'],
                  ['Evening, weekend, or holiday', '$25 added to travel'],
                  ['Hospital, care facility, or jail visit', '$50 added to travel'],
                  ['Loan signing', '$125 per appointment'],
                ].map(([service, price]) => (
                  <tr key={service} className="border-b border-gray-200">
                    <td className="p-3">{service}</td>
                    <td className="p-3 font-semibold text-notary-navy">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mb-8 text-gray-700">
            With that list, a customer 8 miles away with two signatures pays $20 in notary fees plus $35 for travel, or $55
            total. Not sure what to charge for travel? Start with the{' '}
            <Link href="/how-much-to-charge-mobile-notary" className="text-notary-gold hover:underline">
              notary pricing guide
            </Link>
            .
          </p>

          <h2 className="mb-6 mt-12 text-3xl font-bold text-notary-navy">States That Limit Notary Travel Fees</h2>
          <p className="mb-4 text-gray-700">
            In most states you set your own travel fee. These states limit it, so the tool uses their rule instead of a flat
            rate:
          </p>
          <ul className="mb-6 space-y-3 text-gray-700">
            {limitedTravelStates.map((state) => (
              <li key={state.slug}>
                <strong>{state.name}:</strong> {state.note}
              </li>
            ))}
          </ul>
          <p className="mb-8 text-sm text-gray-600">
            Travel rules checked December 25, 2026 against the{' '}
            <a
              href="https://nationalnotary.org/notary-bulletin/blog/2021/07/notary-travel-fees-across-united-states"
              target="_blank"
              rel="noopener noreferrer"
              className="text-notary-gold hover:underline"
            >
              National Notary Association&apos;s state guide
            </a>
            . Rules change, and some states count fees by signer or document instead of signature. Confirm yours in your
            state&apos;s notary handbook. This is general information, not legal advice.
          </p>

          <h2 className="mb-6 mt-12 text-3xl font-bold text-notary-navy">Frequently Asked Questions</h2>
          <div className="mb-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded bg-gray-50 p-6">
                <h3 className="mb-3 text-xl font-bold text-notary-navy">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>

          <ArticleSignupCta source="price-list-maker-article" />

          <div className="mt-12 border-t-2 border-gray-200 pt-8">
            <h3 className="mb-6 text-2xl font-bold text-notary-navy">What to Do Next</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <Link href="/free-marketing-sites-notaries" className="block border-2 border-notary-gold p-6 transition hover:bg-gray-50">
                <h4 className="mb-2 font-bold text-notary-navy">Where to List Your Notary Business</h4>
                <p className="text-sm text-gray-600">Free and paid sites, compared by cost and who searches them</p>
              </Link>
              <Link href="/signing-offer-calculator" className="block border-2 border-notary-gold p-6 transition hover:bg-gray-50">
                <h4 className="mb-2 font-bold text-notary-navy">Signing Offer Calculator</h4>
                <p className="text-sm text-gray-600">See what a loan signing offer really pays per hour</p>
              </Link>
              <Link href="/mobile-notary-fees" className="block border-2 border-notary-gold p-6 transition hover:bg-gray-50">
                <h4 className="mb-2 font-bold text-notary-navy">Notary Fees by State</h4>
                <p className="text-sm text-gray-600">Fee limits and typical mobile rates where you work</p>
              </Link>
              <Link href="/payment-methods-for-notaries" className="block border-2 border-notary-gold p-6 transition hover:bg-gray-50">
                <h4 className="mb-2 font-bold text-notary-navy">Payment Methods for Notaries</h4>
                <p className="text-sm text-gray-600">Ways to get paid at the appointment</p>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
