import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSignupCta from '../../components/ArticleSignupCta';
import ArticleHeader from '../../components/ArticleHeader';
import AuthorByline from '../../components/AuthorByline';
import JsonLd from '../../components/JsonLd';
import SigningOfferCalculator from '../../components/SigningOfferCalculator';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, getAbsoluteUrl } from '../../lib/schema';

const PATH = '/signing-offer-calculator';
const TITLE = 'Signing Offer Calculator: Is This Loan Signing Worth It?';
const DESCRIPTION =
  'Should you take that signing offer? Enter the fee, miles, pages, and time, and see what the job really pays per hour after driving and printing costs, plus the fee to counter with.';

export const metadata: Metadata = {
  title: `${TITLE} | The Bearded Notary`,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    title: TITLE,
    description: 'See what a signing offer really pays per hour after mileage, printing, and every minute of the job.',
    images: ['/images/notary-pricing-guide-featured.png'],
  },
};

const faqs = [
  {
    question: 'How do I know if a loan signing offer is worth taking?',
    answer:
      'Work out what it pays per hour, not per appointment. Subtract your driving and printing costs from the fee, then divide by every minute the job takes: printing and prep, the drive both ways, the appointment, scan-backs, and the shipping drop-off. If that hourly number is below what your time is worth, counter or decline.',
  },
  {
    question: 'Should I count drive time when pricing a signing?',
    answer:
      'Yes. Drive time is usually the biggest part of a mobile job, often longer than the appointment itself. A signing that looks like 45 minutes of work is often two and a half hours once you add the round trip, printing, scan-backs, and the drop-off.',
  },
  {
    question: 'How much does it cost to print a loan package?',
    answer:
      'On a laser printer, toner and paper run about 3 to 4 cents a page, so a 150 to 200 page package costs roughly $5 to $8. On an inkjet it is often 8 cents a page or more, which can double or triple the cost of every package you print.',
  },
  {
    question: 'How do I counter a low signing offer?',
    answer:
      'Reply quickly and keep it short: thank them, name the specifics that drive your price (distance, page count, scan-backs, timing), and give one number. Use the fee-to-hit-your-target figure from the calculator as that number. Many signing companies expect a counter and will meet it or come close.',
  },
  {
    question: 'What hourly rate should a signing agent aim for?',
    answer:
      'There is no single right number. It depends on your market, your experience, and what else you could do with the time. Set a target that covers your taxes and business costs and is worth leaving the house for, then use it consistently so you are not deciding offer by offer on gut feel.',
  },
];

export default function SigningOfferCalculatorPage() {
  const articleSchema = buildArticleSchema({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: '/images/notary-pricing-guide-featured.png',
    dateModified: '2026-12-08',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: getAbsoluteUrl('/') },
    { name: 'Signing Offer Calculator', url: getAbsoluteUrl(PATH) },
  ]);
  const faqSchema = buildFaqSchema(faqs);

  return (
    <div className="min-h-screen bg-white">
      <ArticleHeader title="Is This Signing Worth It? Offer Calculator for Signing Agents" eyebrow="Updated December 2026" />

      <article className="max-w-4xl mx-auto px-4 py-12">
        <JsonLd data={[articleSchema, breadcrumbSchema, faqSchema]} />

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-8 font-semibold">
            &ldquo;Would you take this offer?&rdquo; is one of the most common questions in notary groups. A $100 signing
            sounds fine until you add the drive, the 150 pages you printed, the scan-backs, and the FedEx stop. This
            calculator does that math for you and tells you what the offer actually pays per hour.
          </p>

          <AuthorByline className="mb-8" />

          <SigningOfferCalculator />

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">How to Read the Result</h2>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <div className="border-l-4 border-green-600 bg-gray-50 p-5">
              <p className="font-bold text-green-700 mb-2">Worth taking</p>
              <p className="text-gray-700 text-sm">The offer meets or beats your target hourly rate after costs. Accept it.</p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-gray-50 p-5">
              <p className="font-bold text-yellow-700 mb-2">Counter it</p>
              <p className="text-gray-700 text-sm">Within 20% of your target. Counter with the &ldquo;fee to hit your target&rdquo; number.</p>
            </div>
            <div className="border-l-4 border-red-600 bg-gray-50 p-5">
              <p className="font-bold text-red-700 mb-2">Counter or decline</p>
              <p className="text-gray-700 text-sm">Well under target. Counter firmly, or pass and keep the slot open for a better offer.</p>
            </div>
          </div>

          <p className="text-gray-700 mb-8">
            The number to watch is <strong>net pay per hour</strong>, not the fee. Two offers with the same fee can pay
            very differently: a 10-mile refinance with no scan-backs and a 45-mile purchase signing with a 200-page package
            are not the same job.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">What the Calculator Counts</h2>

          <ul className="space-y-3 text-gray-700 mb-8">
            <li>
              <strong>Driving cost:</strong> round-trip miles times your cost per mile. Gas alone undercounts it; tires,
              maintenance, and depreciation are real costs too, which is why the IRS standard mileage rate is a sensible
              default. Track these miles; they are deductible. See{' '}
              <Link href="/mileage-tracking-for-notaries" className="text-notary-gold hover:underline">
                mileage tracking for notaries
              </Link>
              .
            </li>
            <li>
              <strong>Printing cost:</strong> pages times your cost per page. This is where your printer matters. Laser
              toner is a fraction of inkjet cost per page, and a{' '}
              <Link href="/best-printers-for-notaries" className="text-notary-gold hover:underline">
                dual-tray laser printer
              </Link>{' '}
              also saves the prep time of swapping letter and legal paper.
            </li>
            <li>
              <strong>All of your time:</strong> printing and reviewing the package, the round-trip drive, the appointment,
              scan-backs, and the shipping drop-off. A fast{' '}
              <Link href="/best-scanners-for-notaries" className="text-notary-gold hover:underline">
                portable scanner
              </Link>{' '}
              shortens the scan-back step.
            </li>
          </ul>

          <p className="text-gray-700 mb-8">
            It doesn&apos;t include taxes, insurance, or equipment purchases, so set your target hourly rate high enough to
            cover them. The result is a planning estimate, not financial advice.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">How to Counter a Low Offer</h2>

          <p className="text-gray-700 mb-4">
            Signing companies send low first offers because many notaries accept them. A short, specific counter works
            better than a long explanation:
          </p>

          <div className="bg-gray-50 border-l-4 border-notary-gold p-6 mb-8">
            <p className="text-gray-800 italic">
              &ldquo;Thanks for thinking of me for this one. With the 40-mile round trip, a 200-page package, and
              scan-backs, my fee for this signing is $150. Happy to take it at that rate.&rdquo;
            </p>
          </div>

          <ul className="space-y-2 text-gray-700 mb-8">
            <li>- Reply fast. Offers often go to whoever answers first.</li>
            <li>- Name the specifics that drive the price: distance, page count, scan-backs, evening or weekend timing.</li>
            <li>- Give one number, and use the calculator&apos;s &ldquo;fee to hit your target.&rdquo;</li>
            <li>- If they say no, let it go. Your time is better spent on the companies that pay your rate.</li>
          </ul>

          <p className="text-gray-700 mb-8">
            For the full picture on setting rates, including state fee caps, travel fees, and after-hours pricing, see{' '}
            <Link href="/how-much-to-charge-mobile-notary" className="text-notary-gold hover:underline">
              how much to charge as a mobile notary
            </Link>
            .
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Frequently Asked Questions</h2>

          <div className="space-y-6 mb-12">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-gray-50 p-6 rounded">
                <h3 className="text-xl font-bold text-notary-navy mb-3">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>

          <ArticleSignupCta source="offer-calculator-article" />

          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-2xl font-bold text-notary-navy mb-6">More Tools for Signing Agents</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/how-much-to-charge-mobile-notary" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Notary Pricing Guide</h4>
                <p className="text-gray-600 text-sm">What to charge for every service, with state fee caps and travel fees</p>
              </Link>
              <Link href="/rescission-calendar-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Rescission Deadline Calculator</h4>
                <p className="text-gray-600 text-sm">Work out the 3-day right-to-cancel date for any signing</p>
              </Link>
              <Link href="/best-printers-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Best Printers for Signing Agents</h4>
                <p className="text-gray-600 text-sm">Lower your cost per page and your prep time</p>
              </Link>
              <Link href="/mileage-tracking-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Mileage Tracking for Notaries</h4>
                <p className="text-gray-600 text-sm">Turn every signing drive into a tax deduction</p>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
