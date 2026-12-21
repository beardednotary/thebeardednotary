import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSignupCta from '../../components/ArticleSignupCta';
import AffiliateDisclosure from '../../components/AffiliateDisclosure';
import ArticleHeader from '../../components/ArticleHeader';
import AuthorByline from '../../components/AuthorByline';
import JsonLd from '../../components/JsonLd';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, getAbsoluteUrl } from '../../lib/schema';

export const metadata: Metadata = {
  title: 'Notary Tax Deductions & SE Tax Exemption: Filing Your 2026 Return | The Bearded Notary',
  description: 'Filing your 2026 taxes as a notary or loan signing agent: how to claim the notary self-employment tax exemption ("EN" or "Exempt-Notary"), both 2026 mileage rates, the new $2,000 1099 threshold, and every deduction by category.',
  alternates: {
    canonical: '/notary-tax-deductions',
  },
  openGraph: {
    title: 'Notary Tax Deductions & SE Tax Exemption: Filing Your 2026 Return',
    description: 'Filing your 2026 taxes as a notary or loan signing agent: how to claim the notary self-employment tax exemption ("EN" or "Exempt-Notary"), both 2026 mileage rates, the new $2,000 1099 threshold, and every deduction by category.',
    images: ['/images/notary-pricing-guide-featured.png'],
  },
};

export default function NotaryTaxDeductions() {
  const articleSchema = buildArticleSchema({
    title: 'Notary Tax Deductions & SE Tax Exemption: Filing Your 2026 Return',
    description:
      'Filing your 2026 taxes as a notary or loan signing agent: how to claim the notary self-employment tax exemption ("EN" or "Exempt-Notary"), both 2026 mileage rates, the new $2,000 1099 threshold, and every deduction by category.',
    path: '/notary-tax-deductions',
    image: '/images/notary-pricing-guide-featured.png',
    dateModified: '2026-12-21',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: getAbsoluteUrl('/') },
    { name: 'Notary Tax Deductions', url: getAbsoluteUrl('/notary-tax-deductions') },
  ]);
  const faqSchema = buildFaqSchema([
    {
      question: 'Are notary fees exempt from self-employment tax?',
      answer:
        'Yes. The IRS says fees for services you perform as a notary public are reported on Schedule C but are not subject to self-employment tax. The safe reading is that this covers your notarial fees themselves; travel fees, printing, courier work, and loan signing service fees are best treated as regular self-employment income.',
    },
    {
      question: 'How do I claim the notary exemption on my tax return?',
      answer:
        'Report your notary fees on Schedule C. If notary fees were your only self-employment income, check box 3 on Schedule 2 (Form 1040), line 4, enter "EN", and do not file Schedule SE. If you had $400 or more of other self-employment earnings, enter "Exempt-Notary" and your net notary profit on the dotted line next to Schedule SE, line 3, and subtract it there.',
    },
    {
      question: 'What mileage rate do I use for my 2026 taxes?',
      answer:
        'Two rates: 72.5 cents per mile for business miles driven January 1 through June 30, 2026, and 76 cents per mile for July 1 through December 31, 2026, after the IRS raised the rate mid-year.',
    },
    {
      question: 'Will I get a 1099 from every signing company?',
      answer:
        'Probably not. For 2026, a company only has to send a 1099-NEC once it pays you $2,000 or more in the year (up from $600). You still have to report all of your income, with or without a 1099.',
    },
    {
      question: 'Does this exemption depend on whether I call myself a notary or a loan signing agent?',
      answer:
        'No. The exemption applies to the specific fee component for the notarial act, not to a job title. A loan signing agent still gets the exemption on the pure notarial-fee portion of a signing, but the rest of what they charge for handling the signing is not exempt.',
    },
    {
      question: 'What is the biggest tax deduction for mobile notaries?',
      answer:
        'Vehicle mileage is typically the largest deduction for mobile notaries, followed by the notarial-fee self-employment tax exemption itself. See our mileage deduction guide for the current IRS rate and record-keeping requirements.',
    },
    {
      question: 'Do I need special software to track this?',
      answer:
        'You need a way to separate notarial-fee income from everything else you charge (travel, printing, signing service fees), since that split determines what is exempt. Any accounting software that lets you categorize income works — see our accounting software comparison.',
    },
  ]);

  return (
    <div className="min-h-screen bg-white">
      <ArticleHeader title="Notary Tax Deductions & the Self-Employment Tax Exemption" eyebrow="Updated December 2026 for 2026 tax returns" />

      <article className="max-w-4xl mx-auto px-4 py-12">
        <JsonLd data={[articleSchema, breadcrumbSchema, faqSchema]} />

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-700 mb-8 font-semibold">
            There's one tax rule specific to notaries that most general small-business tax content never mentions,
            plus the full list of deductions that apply to running a notary or loan signing business. This version is
            updated for the 2026 tax year, the return you file in early 2027.
          </p>

          <AuthorByline className="mb-8" />
          <AffiliateDisclosure className="mb-8" />

          <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8">
            <p className="text-gray-800">
              <strong>Disclaimer:</strong> This is general information, not tax advice. Tax rules change and your
              situation may differ. Confirm anything here against current IRS guidance or with a tax professional
              before you file.
            </p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-8">
            <h2 className="text-2xl font-bold text-notary-navy mb-3">What&apos;s Different on Your 2026 Return</h2>
            <ul className="space-y-2 text-gray-800">
              <li>
                <strong>Two mileage rates.</strong> The IRS raised the business rate mid-year: 72.5¢ per mile for
                January–June 2026 and 76¢ per mile for July–December 2026. Your mileage log needs dates so you can
                split the miles.
              </li>
              <li>
                <strong>Fewer 1099s.</strong> For 2026, companies only have to send a 1099-NEC once they pay you $2,000
                or more in the year (it used to be $600). Smaller signing services may not send one, but that income is
                still taxable. Total it from your own records and bank deposits.
              </li>
              <li>
                <strong>Last 2026 estimated payment.</strong> The fourth-quarter estimated tax payment for 2026 is due
                January 15, 2027.
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">The Notarial Fee Exemption (Get This Part Right)</h2>

          <p className="text-gray-700 mb-6">
            The IRS says it directly in Publication 334: fees you receive for services you perform as a notary
            public are reported on Schedule C, but they are not subject to self-employment tax. That&apos;s a real,
            meaningful exemption (self-employment tax is 15.3% on most of your profit). But it&apos;s narrower than a
            lot of notary content makes it sound.
          </p>

          <div className="bg-blue-50 border-2 border-blue-500 p-8 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">What's actually exempt vs. what isn't</h3>
            <div className="space-y-3 text-gray-700">
              <p><strong>Exempt from self-employment tax:</strong> The specific fee for the notarial act itself (your state's per-signature acknowledgment/jurat fee)</p>
              <p><strong>NOT exempt — still subject to self-employment tax:</strong> Travel fees, printing charges, document handling, administrative fees, and loan signing service fees</p>
            </div>
          </div>

          <p className="text-gray-700 mb-6">
            This is a distinction about which fee component you're being paid, not about your job title. Plenty of
            content frames this as "notaries don't pay self-employment tax, but loan signing agents do" — that's not
            quite right. If you're a loan signing agent, the pure notarial-fee portion of what you charge is still
            exempt. The travel fee, printing, and the flat rate you charge for handling the signing itself are not.
            Since loan signing agents typically earn most of their income from that non-exempt portion, the practical
            effect is similar, but the underlying rule is about the fee type, not the title.
          </p>

          <p className="text-gray-700 mb-6">
            The IRS doesn&apos;t spell out exactly where notary services end and the rest of a signing begins. Treating
            only the notarial fees as exempt is the conservative reading, and it&apos;s the one that won&apos;t leave you
            owing back self-employment tax if you&apos;re ever asked to justify it. If a big share of your income is in
            a gray area, that&apos;s worth a conversation with a tax professional.
          </p>

          <p className="text-gray-700 mb-6">
            You still report notarial fees as income and still pay income tax on them. They&apos;re only left out of
            the self-employment tax calculation. Here&apos;s how the Schedule SE instructions say to do it:
          </p>

          <div className="bg-blue-50 border-2 border-blue-500 p-8 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">How to claim it on your return</h3>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Notary fees were your only self-employment income:</strong> report them on Schedule C, then on
                Schedule 2 (Form 1040), line 4, check box 3 and enter &quot;EN&quot;. Don&apos;t file Schedule SE.
              </p>
              <p>
                <strong>You also had $400 or more of other self-employment earnings</strong> (signing fees, travel,
                printing): on Schedule SE, write &quot;Exempt—Notary&quot; and your net profit as a notary on the dotted
                line to the left of line 3, then subtract that amount on line 3.
              </p>
              <p className="text-sm">
                Note that the exempt amount is your <em>net profit</em> as a notary, not your gross fees, so expenses
                tied to your notary work reduce it. Tax software usually handles this through the Schedule SE section.
                Look for the notary option rather than entering it by hand.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 border-2 border-notary-gold/40 p-6 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-3">Why your recordkeeping has to separate these</h3>
            <p className="text-gray-700">
              Since only the notarial-act fee is exempt, you need records that clearly separate that fee from travel
              charges, printing, and any flat signing-service rate you charge. This is exactly what a sequential
              journal is for — logging the notarial fee specifically, separate from what you invoice overall for the
              appointment.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Tax Deductions by Category</h2>

          <p className="text-gray-700 mb-6">
            Separate from the exemption above, self-employed notaries and loan signing agents can deduct ordinary
            business expenses the same as any other small business. These generally fall into four categories.
          </p>

          <h3 className="text-2xl font-bold text-notary-navy mt-10 mb-4">1. Professional Expenses</h3>
          <p className="text-gray-700 mb-4">Costs tied to becoming and staying a notary or signing agent:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-8">
            <li>Notary commission fees and state filing costs</li>
            <li>Notary bond premiums</li>
            <li>Notary stamp, seal, and embosser</li>
            <li>Notary journal(s)</li>
            <li>E&O (errors and omissions) insurance and other business liability insurance premiums</li>
            <li>Training and certification costs (Loan Signing System, NNA background screening, continuing education)</li>
            <li>Business-related books and reference materials — see our <Link href="/essential-notary-books" className="text-notary-gold hover:underline">recommended reading list</Link></li>
          </ul>

          <h3 className="text-2xl font-bold text-notary-navy mt-10 mb-4">2. Administrative Expenses</h3>
          <p className="text-gray-700 mb-4">Day-to-day costs of running the business:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-8">
            <li>Office supplies and equipment — paper, pens, clipboards, a bag to carry it all, printers, scanners, ink, toner (see our <Link href="/best-printers-for-notaries" className="text-notary-gold hover:underline">printer guide</Link> and <Link href="/best-scanners-for-notaries" className="text-notary-gold hover:underline">scanner guide</Link>)</li>
            <li>Home office costs, if you have a space used exclusively for business (a percentage of rent/mortgage interest, utilities, and insurance, or the IRS simplified home-office rate)</li>
            <li>Office or shared workspace rent, if applicable</li>
            <li>Phone and internet costs tied to business use</li>
            <li>Software — accounting/invoicing tools, mileage tracking apps, e-journal or RON platform fees (see our <Link href="/smart-money-management-for-notaries" className="text-notary-gold hover:underline">accounting software comparison</Link> and <Link href="/mileage-tracking-for-notaries" className="text-notary-gold hover:underline">mileage tracking guide</Link>)</li>
            <li>Printing, postage, and shipping costs for loan documents</li>
            <li>Business bank account fees and credit card processing fees</li>
          </ul>

          <h3 className="text-2xl font-bold text-notary-navy mt-10 mb-4">3. Travel Expenses</h3>
          <p className="text-gray-700 mb-4">
            For mobile notaries, this is usually the single largest deduction category — bigger than any of the
            above.
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-4">
            <li>Vehicle mileage for business trips (signings, deliveries, supply runs, business errands)</li>
            <li>Parking and tolls</li>
            <li>Lodging, meals, and car rental for trips that take you away from home overnight on business</li>
          </ul>
          <p className="text-gray-700 mb-8">
            For your 2026 return, use 72.5¢ per mile for business miles driven January through June and 76¢ per mile
            for July through December. The IRS raised the rate mid-year, so a single rate for the whole year gets it
            wrong. The{' '}
            <Link href="/mileage-tracking-for-notaries" className="text-notary-gold hover:underline font-semibold">
              mileage tracking and deduction guide
            </Link>{' '}
            has a calculator that splits the two, plus what counts as a business mile and what your log needs to show.
          </p>

          <h3 className="text-2xl font-bold text-notary-navy mt-10 mb-4">4. Marketing Expenses</h3>
          <p className="text-gray-700 mb-4">Costs of getting found and getting booked:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-8">
            <li>Business cards, flyers, and other print marketing</li>
            <li>Online directory listings — see our <Link href="/free-marketing-sites-notaries" className="text-notary-gold hover:underline">free marketing sites guide</Link></li>
            <li>Website hosting, domain, and development costs</li>
            <li>Paid ads and social media promotion</li>
            <li>Professional photography for marketing materials</li>
            <li>Business meals with clients or referral partners (typically limited to 50% of the cost)</li>
          </ul>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Before You File: 2026 Checklist</h2>

          <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-8">
            <li>
              <strong>Total your income by type.</strong> Separate notarial fees from signing, travel, printing, and
              courier fees. Your journal shows the notarial fees, and your invoices or bank deposits show the rest.
            </li>
            <li>
              <strong>Match your 1099-NECs against your records.</strong> Companies that paid you under $2,000 in 2026
              may not send one, so don&apos;t use 1099s as your income total.
            </li>
            <li>
              <strong>Split your mileage at June 30.</strong> Miles through June 30 at 72.5¢, miles from July 1 at 76¢.
            </li>
            <li>
              <strong>Gather receipts by category:</strong> commission, bond, stamp and journal, E&amp;O insurance,
              training, supplies, printer and toner, phone, software, and marketing.
            </li>
            <li>
              <strong>Make the January 15, 2027 estimated payment</strong> if you&apos;ve been paying quarterly.
            </li>
            <li>
              <strong>Claim the notary exemption</strong> using &quot;EN&quot; or &quot;Exempt—Notary&quot; as described
              above, if you had notarial fee income.
            </li>
          </ul>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Frequently Asked Questions</h2>

          <div className="space-y-6 mb-12">
            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Are notary fees exempt from self-employment tax?</h3>
              <p className="text-gray-700">
                Yes. The IRS says fees for services you perform as a notary public are reported on Schedule C but
                aren&apos;t subject to self-employment tax. The safe reading is that this covers your notarial fees
                themselves. Travel fees, printing, courier work, and loan signing service fees are best treated as
                regular self-employment income.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How do I claim the notary exemption on my tax return?</h3>
              <p className="text-gray-700">
                Report your notary fees on Schedule C. If they were your only self-employment income, check box 3 on
                Schedule 2 (Form 1040), line 4, enter &quot;EN&quot;, and don&apos;t file Schedule SE. If you had $400
                or more of other self-employment earnings, enter &quot;Exempt—Notary&quot; and your net notary profit on
                the dotted line next to Schedule SE, line 3, and subtract it there.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What mileage rate do I use for my 2026 taxes?</h3>
              <p className="text-gray-700">
                Two rates: 72.5¢ per mile for business miles driven January 1 through June 30, 2026, and 76¢ per mile
                for July 1 through December 31, 2026. The{' '}
                <Link href="/mileage-tracking-for-notaries" className="text-notary-gold hover:underline">mileage calculator</Link>{' '}
                splits them for you.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Will I get a 1099 from every signing company?</h3>
              <p className="text-gray-700">
                Probably not. For 2026, a company only has to send a 1099-NEC once it pays you $2,000 or more in the
                year (up from $600). You still have to report all of your income, with or without a 1099.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Does this depend on whether I'm a notary or a loan signing agent?</h3>
              <p className="text-gray-700">
                No — it depends on the fee type, not the title. A loan signing agent still gets the exemption on the
                pure notarial-fee portion of a signing; the rest of what's charged for handling the signing is not
                exempt.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What's the biggest tax deduction for mobile notaries?</h3>
              <p className="text-gray-700">
                Vehicle mileage is typically the largest deduction, followed by the notarial-fee exemption itself.
                See the <Link href="/mileage-tracking-for-notaries" className="text-notary-gold hover:underline">mileage guide</Link> for the current rate and requirements.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Do I need special software to track this?</h3>
              <p className="text-gray-700">
                You need a way to separate notarial-fee income from everything else you charge, since that split
                determines what's exempt. Any accounting software that lets you categorize income works — see our{' '}
                <Link href="/smart-money-management-for-notaries" className="text-notary-gold hover:underline">accounting software comparison</Link>.
              </p>
            </div>
          </div>

          <ArticleSignupCta source="tax-deductions-article" />

          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-2xl font-bold text-notary-navy mb-6">Related Resources:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/smart-money-management-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Smart Money Management for Notaries</h4>
                <p className="text-gray-600 text-sm">Bank accounts, credit cards, and accounting software</p>
              </Link>
              <Link href="/mileage-tracking-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Notary Mileage Tracking & Deduction Guide</h4>
                <p className="text-gray-600 text-sm">The current IRS rate, log requirements, and a calculator</p>
              </Link>
              <Link href="/how-much-to-charge-mobile-notary" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Mobile Notary Pricing Guide</h4>
                <p className="text-gray-600 text-sm">Make sure your rates account for the non-exempt portion of your income</p>
              </Link>
              <Link href="/best-printers-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Best Printer for Notaries & Loan Signing Agents</h4>
                <p className="text-gray-600 text-sm">A deductible expense worth getting right</p>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
