import Link from 'next/link';
import type { Metadata } from 'next';
import ArticleSignupCta from '../../components/ArticleSignupCta';
import ArticleHeader from '../../components/ArticleHeader';
import AuthorByline from '../../components/AuthorByline';
import JsonLd from '../../components/JsonLd';
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, getAbsoluteUrl } from '../../lib/schema';

export const metadata: Metadata = {
  title: 'How to Become a Notary in California (2027): Steps, Cost & Timeline | The Bearded Notary',
  description: 'How to become a notary in California in 2027: the 6-hour course, $40 exam, Live Scan, and $15,000 bond, about $400-600 and 3 months total. Plus the new $20 fee cap.',
  alternates: {
    canonical: '/how-to-become-a-notary-in-california', 
  },  
  openGraph: {
    title: 'How to Become a Notary in California (2027): Steps, Cost & Timeline',
    description: 'Step-by-step California notary guide with cost, timeline, exam tips, and what to do after you pass.',
    images: ['/images/how-to-become-a-notary-california-infographic.png'],
  },
};

export default function HowToBecomeNotaryCalifornia() {
  const articleSchema = buildArticleSchema({
    title: 'How to Become a Notary in California (2027): Steps, Cost & Timeline',
    description:
      'How to become a notary in California in 2027: the 6-hour course, $40 exam, Live Scan, and $15,000 bond, about $400-600 and 3 months total. Plus the new $20 fee cap.',
    path: '/how-to-become-a-notary-in-california',
    image: '/images/how-to-become-a-notary-california-infographic.png',
    datePublished: '2020-05-18',
    dateModified: '2026-12-19',
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: getAbsoluteUrl('/') },
    {
      name: 'How to Become a Notary in California',
      url: getAbsoluteUrl('/how-to-become-a-notary-in-california'),
    },
  ]);
  const faqSchema = buildFaqSchema([
    {
      question: 'What changes for California notaries in 2027?',
      answer:
        'On January 1, 2027, AB 1597 raises the maximum fee for an acknowledgment or jurat from $15 to $20 per signature, and for depositions from $30 to $35. Remote online notarization is still not allowed: SB 696 takes effect only when the Secretary of State finishes its system, or January 1, 2030 at the latest.',
    },
    {
      question: 'How long does it take to become a notary in California?',
      answer:
        'Plan on about three months. The course takes a day or two, exam results take 15 to 20 business days, and as of December 2026 the Secretary of State was processing applications about eight weeks after the exam date. You then have 30 days to file your oath and bond.',
    },
    {
      question: 'How much does it cost to become a notary in California?',
      answer:
        'Most new California notaries should expect to spend roughly four hundred to six hundred dollars total when you include education, exam fees, fingerprinting, bond, stamp, and supplies.',
    },
    {
      question: 'What are the requirements to become a notary in California?',
      answer:
        'You must be at least eighteen, be a legal California resident, pass a background check, complete a state-approved education course, and pass the California notary exam.',
    },
    {
      question: 'How hard is the California notary exam?',
      answer:
        'The exam is manageable with real preparation. You need a score of 70 or more to pass, and the official Notary Public Handbook covers the laws it tests. If you fail, you can retake it for $20, but not more than once in the same calendar month.',
    },
    {
      question: 'Can I start notarizing immediately after passing my exam?',
      answer:
        'No. You must first receive your commission, obtain your bond and supplies, and file your oath and bond with the county clerk before you are authorized to notarize.',
    },
  ]);

  return (
    <div className="min-h-screen bg-white">
      <ArticleHeader title="How to Become a Notary in California (2027 Guide)" eyebrow="Updated December 2026" />

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <JsonLd data={[articleSchema, breadcrumbSchema, faqSchema]} />
        
        <div className="prose prose-lg max-w-none">
          
          <p className="text-xl text-gray-700 mb-8 font-semibold">
            To become a notary in California, complete a 6-hour state-approved course, pass the $40 state exam, clear a
            Live Scan background check, then file a $15,000 bond and your oath with the county clerk within 30 days of
            your commission starting. Budget about $400-600 and roughly three months from course to commission.
          </p>

          <AuthorByline className="mb-8" />

          <p className="text-gray-700 mb-8">
            If you are planning beyond the commission itself, the next two pages most California readers need are the{' '}
            <Link href="/first-30-days-new-notary" className="text-notary-gold hover:underline">
              First 30 Days action plan
            </Link>{' '}
            and the{' '}
            <Link href="/mobile-notary-supplies" className="text-notary-gold hover:underline">
              Mobile Notary Supplies Checklist
            </Link>
            . Those will help you turn the commission into actual booked work.
          </p>

          <div className="bg-blue-50 border-2 border-blue-500 p-8 mb-8 rounded">
            <h2 className="text-2xl font-bold text-notary-navy mb-4">Quick Overview: California Notary Process</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-notary-navy mb-3">Basic Requirements:</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>✓ 18 years or older</li>
                  <li>✓ California legal resident</li>
                  <li>✓ Pass background check</li>
                  <li>✓ Pass state exam (70% minimum)</li>
                  <li>✓ Complete 6-hour course</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-notary-navy mb-3">Time & Cost:</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>✓ Total timeline: about 3 months</li>
                  <li>✓ Total cost: $400-600</li>
                  <li>✓ Commission: 4 years</li>
                  <li>✓ Passing score: 70</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-8">
            <h2 className="text-2xl font-bold text-notary-navy mb-3">What Changes in 2027</h2>
            <ul className="space-y-2 text-gray-800">
              <li>
                <strong>Higher fee cap on January 1, 2027.</strong> AB 1597 raises the maximum for an acknowledgment or
                jurat from $15 to $20 per signature, and for depositions from $30 to $35 (plus $12 for the oath and $12
                for the certificate).
              </li>
              <li>
                <strong>Still no remote online notarization.</strong> SB 696 lets California notaries notarize over
                video only once the Secretary of State finishes its system, or January 1, 2030 at the latest. Until
                then, signers must appear in person.
              </li>
              <li>
                <strong>Plan for processing time.</strong> As of December 18, 2026, the Secretary of State was processing
                applications from exams taken October 24, 2026, about eight weeks behind. Check the{' '}
                <a href="https://www.sos.ca.gov/notary/processing-times/" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">
                  current processing dates
                </a>{' '}
                before you plan your start date.
              </li>
            </ul>
          </div>

          {/* Featured Image */}
          <div className="my-8">
            <img 
              src="/images/how-to-become-a-notary-california-featured.png"
              alt="How to Become a Notary in California - Complete process infographic"
              className="w-full max-w-2xl mx-auto"
            />
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Why Become a California Notary?</h2>

          <p className="text-gray-700 mb-6">
            California is one of the best states for notary income. Here's why:
          </p>

          <div className="bg-gray-50 p-6 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">California Notary Advantages</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <strong>$20 per signature</strong> (up from $15 as of January 1, 2027) - One of the highest maximum fees in the nation
              </li>
              <li>
                <strong>40 million residents</strong> - Massive population = constant demand
              </li>
              <li>
                <strong>Active real estate market</strong> - More home sales = more notarizations
              </li>
              <li>
                <strong>Unlimited travel fees</strong> - Mobile notaries add $25-75 per appointment
              </li>
              <li>
                <strong>Flexible income</strong> - Part-time work or a full-time path, depending on your market
              </li>
            </ul>
          </div>

          <p className="text-gray-700 mb-8">
            <strong>Income potential:</strong> Part-time mobile notaries often earn around $1,500-3,000/month, while loan signing work can pay more for notaries who want that niche. See our <Link href="/how-much-to-charge-mobile-notary" className="text-notary-gold hover:underline">complete pricing guide</Link>.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">California Notary Requirements</h2>

          <p className="text-gray-700 mb-6">
            Before you begin the process, make sure you meet these eligibility requirements:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border-2 border-notary-gold p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">✓ Age: 18 or Older</h3>
              <p className="text-gray-700">
                You must be at least 18 years old on the date you submit your application.
              </p>
            </div>

            <div className="bg-white border-2 border-notary-gold p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">✓ Residency: California Legal Resident</h3>
              <p className="text-gray-700">
                You must be a legal resident of California. You do NOT need to be a U.S. citizen, but you must have legal presence in the state.
              </p>
            </div>

            <div className="bg-white border-2 border-notary-gold p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">✓ Background: Pass Criminal Check</h3>
              <p className="text-gray-700 mb-3">
                You must pass a background check via Live Scan fingerprinting.
              </p>
              <p className="text-gray-700 mb-2"><strong>The Secretary of State recommends denial for:</strong></p>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Failing to disclose any arrest or conviction (even one dismissed or decades old)</li>
                <li>A felony conviction where fewer than 10 years have passed since probation ended</li>
                <li>A disqualifying misdemeanor where fewer than 5 years have passed since probation ended</li>
                <li>Cases where the facts, severity, or aggravating factors warrant denial</li>
              </ul>
              <p className="text-gray-700 mt-3 text-sm italic">
                You must disclose all convictions on the application. Denials can be appealed through an administrative
                hearing. See the Secretary of State&apos;s Disciplinary Guidelines for the full list.
              </p>
            </div>

            <div className="bg-white border-2 border-notary-gold p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">✓ Education: 6-Hour Approved Course</h3>
              <p className="text-gray-700">
                Must complete a state-approved 6-hour notary education course before taking the exam. Renewals require a 3-hour refresher course.
              </p>
            </div>

            <div className="bg-white border-2 border-notary-gold p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">✓ Exam: Pass with 70% or Higher</h3>
              <p className="text-gray-700">
                Must score 70 or more on the California Notary Public Exam, given by CPS HR Consulting for the Secretary of State.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">How Much Does It Cost to Become a California Notary?</h2>

          <p className="text-gray-700 mb-6">
            Expect to spend <strong>$400-600 total</strong> to become a California notary. Here's the complete breakdown:
          </p>

          <div className="overflow-x-auto bg-white border-2 border-gray-300 p-6 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">Complete Cost Breakdown</h3>
            <table className="w-full text-gray-700">
              <thead>
                <tr className="border-b-2 border-notary-navy">
                  <th className="text-left py-2 pr-4">Item</th>
                  <th className="text-left py-2 pr-4">Cost</th>
                  <th className="text-left py-2 pr-4">Required?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">6-Hour Education Course</td>
                  <td className="py-2 pr-4">$50-150</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Exam + Application Fee</td>
                  <td className="py-2 pr-4">$40</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Live Scan Fingerprinting</td>
                  <td className="py-2 pr-4">$70-100</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Notary Bond ($15,000)</td>
                  <td className="py-2 pr-4">$40-60</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Notary Stamp/Seal</td>
                  <td className="py-2 pr-4">$25-40</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Notary Journal</td>
                  <td className="py-2 pr-4">$15-25</td>
                  <td className="py-2 pr-4">Yes</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">E&O Insurance (recommended)</td>
                  <td className="py-2 pr-4">$50-150/year</td>
                  <td className="py-2 pr-4">No, but highly recommended</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Business Cards</td>
                  <td className="py-2 pr-4">$20-50</td>
                  <td className="py-2 pr-4">No</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="py-2 pr-4">Additional Supplies</td>
                  <td className="py-2 pr-4">$30-50</td>
                  <td className="py-2 pr-4">Recommended</td>
                </tr>
                <tr className="bg-notary-gold bg-opacity-20 font-bold">
                  <td className="py-3 pr-4">TOTAL</td>
                  <td className="py-3 pr-4">$400-600</td>
                  <td className="py-3 pr-4">-</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 mb-8">
            <strong>Good news:</strong> Your commission lasts 4 years. If you complete just 10 mobile notarizations at $50 each, you've covered your costs. Everything after that is profit.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">How Long Does It Take to Become a California Notary?</h2>

          <p className="text-gray-700 mb-6">
            <strong>Total timeline: about 3 months</strong> from starting your course to holding a commission. The slowest parts are exam results and the Secretary of State&apos;s processing queue, not anything you control:
          </p>

          <div className="bg-gray-50 p-6 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">Timeline Breakdown</h3>
            
            <div className="space-y-4">
              <div className="border-l-4 border-notary-gold pl-4">
                <h4 className="font-bold text-notary-navy">Weeks 1-2: Course and Exam Registration</h4>
                <p className="text-gray-700">Complete the 6-hour course (often 1-2 days online) and book an exam session with CPS HR Consulting. Sessions are limited, so book early.</p>
              </div>

              <div className="border-l-4 border-notary-gold pl-4">
                <h4 className="font-bold text-notary-navy">Exam Day</h4>
                <p className="text-gray-700">Bring your application, passport photo, course certificate, and the $40 fee. Your application is submitted at the exam site.</p>
              </div>

              <div className="border-l-4 border-notary-gold pl-4">
                <h4 className="font-bold text-notary-navy">3-4 Weeks After the Exam: Results</h4>
                <p className="text-gray-700">Results currently take 15-20 business days. Once you pass, get your Live Scan fingerprints done (required within one year of the exam).</p>
              </div>

              <div className="border-l-4 border-notary-gold pl-4">
                <h4 className="font-bold text-notary-navy">About 8 Weeks After the Exam: Commission Packet</h4>
                <p className="text-gray-700">The Secretary of State processes your application and background check, then mails your commission packet.</p>
              </div>

              <div className="border-l-4 border-notary-gold pl-4">
                <h4 className="font-bold text-notary-navy">Within 30 Days of Your Commission Start: File and Start Working</h4>
                <p className="text-gray-700">Buy your bond, stamp, and journal, then file your oath and bond with the county clerk. You can notarize once they are filed.</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-8">
            <p className="text-gray-800 font-semibold">
              ⚠️ CRITICAL DEADLINE: You have 30 calendar days from your commission start date to file your oath and bond. Miss this deadline and your commission is void - you'll have to start over.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Step-by-Step: How to Become a California Notary</h2>

          <p className="text-gray-700 mb-6">
            Now let's walk through each step in detail:
          </p>

          {/* Step 1 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Complete 6-Hour Approved Education Course
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              All first-time notary applicants must complete a 6-hour course approved by the California Secretary of State. (Renewals only need 3 hours.)
            </p>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">What the Course Covers:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>California notary laws and regulations</li>
                <li>Proper notarization procedures</li>
                <li>Types of notarial acts (acknowledgments, jurats, oaths)</li>
                <li>How to identify signers and verify documents</li>
                <li>Journal requirements and record-keeping</li>
                <li>Common mistakes and how to avoid them</li>
                <li>Ethics and liability</li>
              </ul>
            </div>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">Where to Take the Course:</h4>
              <p className="text-gray-700 mb-2">
                The Secretary of State maintains a <a href="https://www.sos.ca.gov/notary/education/" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">list of approved education vendors</a>. Popular options:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li><strong>Online courses:</strong> $50-100, complete at your own pace</li>
                <li><strong>In-person classes:</strong> $100-150, one-day workshops</li>
                <li><strong>Recommended:</strong> National Notary Association (NNA) - comprehensive, well-reviewed</li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>Time commitment:</strong> 6 hours total. Online courses can be completed in 1-2 days.
            </p>

            <p className="text-gray-700">
              <strong>Proof of completion:</strong> You'll receive a certificate that you MUST bring to the exam. Keep this safe!
            </p>
          </div>

          {/* Step 2 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Schedule Your Notary Exam
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              The California Notary Public Exam is administered by <a href="https://www.cpshr.us/exams/notary" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">CPS HR Consulting</a>, the state's contracted testing provider.
            </p>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">How to Schedule:</h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Visit <a href="https://www.cpshr.us/exams/notary" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">cpshr.us/exams/notary</a></li>
                <li>Select "Schedule an Exam"</li>
                <li>Choose your preferred test location (available statewide)</li>
                <li>Pick an available date and time</li>
                <li>Pay the $40 exam + application fee</li>
              </ol>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>Exam availability:</strong> CPS HR Consulting posts the schedule a few months at a time, and sessions are limited. If you don&apos;t see a session in the online system, it is full or not open yet, so register as soon as you finish your course.
            </p>

            <p className="text-gray-700">
              <strong>Pro tip:</strong> Leave yourself a week or two to study between the course and the exam, but book the session first, since open seats go quickly.
            </p>
          </div>

          {/* Step 3 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Study for and Pass the Exam
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              The California Notary Public Exam is a written test given by CPS HR Consulting. You need a score of <strong>70 or more</strong> to pass. The official Notary Public Handbook is the source for the laws it covers.
            </p>

            <div className="bg-blue-50 border-2 border-blue-500 p-6 mb-4">
              <h4 className="font-bold text-notary-navy mb-3">Exam Stats You Should Know:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• <strong>Passing score:</strong> 70 or more</li>
                <li>• <strong>Results:</strong> 15-20 business days, by email and in your CPS HR account</li>
                <li>• <strong>Retake policy:</strong> $20, and no more than once in the same calendar month</li>
                <li>• <strong>Results are valid:</strong> one year from the exam date</li>
              </ul>
            </div>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">Topics to Know Cold:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Acknowledgments vs. jurats, and when each is used</li>
                <li>Satisfactory evidence of identity</li>
                <li>Journal entries, including when a thumbprint is required</li>
                <li>Maximum fees, the bond, and the 30-day filing rule</li>
                <li>What counts as the unauthorized practice of law</li>
              </ul>
            </div>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">How to Study Effectively:</h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>
                  <strong>Download the Notary Public Handbook</strong> - Available free from the <a href="https://www.sos.ca.gov/notary/" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">California Secretary of State</a>. This is your primary study resource.
                </li>
                <li>
                  <strong>Review your course materials</strong> - Go through your 6-hour course notes
                </li>
                <li>
                  <strong>Take practice tests</strong> - Your course provider likely includes practice exams. Take them multiple times until you're consistently scoring 80%+
                </li>
                <li>
                  <strong>Focus on high-weight topics</strong> - Know the difference between acknowledgments, jurats, and oaths. Understand ID requirements cold.
                </li>
                <li>
                  <strong>Study for 1-2 weeks</strong> - 30-60 minutes per day is sufficient for most people
                </li>
              </ol>
            </div>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">What to Bring to the Exam:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Valid photo ID (CA driver's license or DMV ID card)</li>
                <li>Completed Notary Public Application form</li>
                <li>2" x 2" color passport photo</li>
                <li>Proof of completion certificate from your 6-hour course</li>
                <li>Registration confirmation</li>
                <li>$40 fee (check or money order - NO CASH)</li>
              </ul>
            </div>

            <p className="text-gray-700">
              <strong>Exam day tips:</strong> Arrive 15 minutes early. Read each question carefully. Don't overthink - the answers are usually straightforward. If you don't know an answer, skip it and come back.
            </p>
          </div>

          {/* Step 4 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Complete Live Scan Fingerprinting
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              After passing your exam, you must complete a background check via Live Scan fingerprinting. This must be done <strong>within one year</strong> of passing the exam.
            </p>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">How to Complete Live Scan:</h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>Download the <a href="https://www.sos.ca.gov/notary/" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">Request for Live Scan Service form</a> from the Secretary of State website</li>
                <li>Complete the form (include your OCA number from your exam results)</li>
                <li>Find an authorized Live Scan provider near you (police stations, UPS stores, private fingerprinting services)</li>
                <li>Bring valid photo ID and the completed form</li>
                <li>Pay the Live Scan fee ($70-100 depending on provider)</li>
                <li>Results are sent electronically to the Secretary of State</li>
              </ol>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>Processing time:</strong> Your commission isn&apos;t issued until the DOJ and FBI reports come back clear. Any criminal history has to be reviewed first, which can add weeks.
            </p>

            <p className="text-gray-700">
              <strong>Pro tip:</strong> Complete your Live Scan the same week you pass your exam to keep momentum going.
            </p>
          </div>

          {/* Step 5 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                5
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Await Your Commission Packet
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              Once your application is approved and your background check clears, the Secretary of State will mail your commission packet to your address of record.
            </p>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">What's in the Commission Packet:</h4>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>Cover letter with instructions</li>
                <li>Notary Public Commission Certificate (your official license!)</li>
                <li>Two Notary Public Oath and Certificate of Filing forms</li>
                <li>Certificate of Authorization to Manufacture Notary Public Seals</li>
                <li>List of authorized seal manufacturers</li>
                <li>Filing instructions</li>
              </ul>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>Timeline:</strong> As of December 18, 2026, the Secretary of State was processing applications from exams taken October 24, 2026, so expect your packet roughly eight weeks after your exam.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="text-gray-800">
                <strong>Important:</strong> Your commission start date is printed on your certificate. You have 30 days from this date to file your oath and bond. The clock is ticking!
              </p>
            </div>
          </div>

          {/* Step 6 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                6
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  Purchase Required Supplies
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              Once you receive your commission packet, immediately purchase your required supplies. You'll need these to file your oath and bond.
            </p>

            <div className="space-y-4">
              <div className="bg-white p-4">
                <h4 className="font-bold text-notary-navy mb-2">1. Notary Bond ($15,000)</h4>
                <p className="text-gray-700 mb-2">
                  <strong>Cost:</strong> $40-60 for 4 years
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Required:</strong> Yes - must be filed with county clerk within 30 days
                </p>
                <p className="text-gray-700">
                  <strong>What it is:</strong> A $15,000 surety bond that protects the public if you make an error. This does NOT protect you - it protects clients.
                </p>
              </div>

              <div className="bg-white p-4">
                <h4 className="font-bold text-notary-navy mb-2">2. E&O Insurance</h4>
                <p className="text-gray-700 mb-2">
                  <strong>Cost:</strong> $50-150/year ($25,000-$100,000 coverage)
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Required:</strong> No, but HIGHLY recommended
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>What it is:</strong> Errors & Omissions insurance protects YOU if you make a mistake. The bond protects the public; E&O protects your personal assets.
                </p>
                <p className="text-gray-700">
                  <strong>Recommendation:</strong> Get at least $25,000 E&O. If you plan to do loan signings, get $100,000 (title companies often require it). See our <Link href="/notary-eo-insurance" className="text-notary-gold hover:underline">E&O insurance guide</Link> for where to get it.
                </p>
              </div>

              <div className="bg-white p-4">
                <h4 className="font-bold text-notary-navy mb-2">3. Notary Stamp/Seal</h4>
                <p className="text-gray-700 mb-2">
                  <strong>Cost:</strong> $25-40
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Required:</strong> Yes
                </p>
                <p className="text-gray-700 mb-3">
                  <strong>Where to buy:</strong> Only from manufacturers on the authorized list included in your commission packet. Do NOT buy from Amazon or random online sellers - your stamp must meet specific California requirements.
                </p>
                <p className="text-gray-700">
                  <strong>Requirements:</strong> Must include your name, commission number, county, and expiration date in the exact format required by law.
                </p>
              </div>

              <div className="bg-white p-4">
                <h4 className="font-bold text-notary-navy mb-2">4. Notary Journal</h4>
                <p className="text-gray-700 mb-2">
                  <strong>Cost:</strong> $15-25
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Required:</strong> Yes - you must keep a sequential journal of ALL notarial acts
                </p>
                <p className="text-gray-700">
                  <strong>Specifications:</strong> Must be bound (not spiral), tamper-evident, with sequential page numbers. Available from notary supply vendors or office supply stores.
                </p>
              </div>
            </div>

            <p className="text-gray-700 mt-4">
              See our complete <Link href="/mobile-notary-supplies" className="text-notary-gold hover:underline">Mobile Notary Supplies Checklist</Link> for additional recommended items (business cards, pens, folders, etc.).
            </p>
          </div>

          {/* Step 7 */}
          <div className="mb-12 bg-gray-50 p-8 rounded">
            <div className="flex items-start mb-4">
              <div className="bg-notary-gold text-white font-bold text-2xl rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                7
              </div>
              <div>
                <h3 className="text-2xl font-bold text-notary-navy mb-2">
                  File Your Oath and Bond at County Clerk
                </h3>
              </div>
            </div>

            <p className="text-gray-700 mb-4">
              This is the final step! You must file your oath of office and notary bond with the county clerk in the county where your principal place of business is located.
            </p>

            <div className="bg-red-50 border-2 border-red-500 p-6 mb-4">
              <p className="text-red-900 font-bold mb-2">
                🚨 CRITICAL DEADLINE: 30 Calendar Days
              </p>
              <p className="text-gray-800">
                You must file your oath and bond within 30 calendar days of your commission start date (printed on your certificate). This deadline CANNOT be extended. Miss it and your commission is void - you'll have to reapply and start over.
              </p>
            </div>

            <div className="bg-white p-4 mb-4">
              <h4 className="font-bold text-notary-navy mb-2">How to File:</h4>
              <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                <li>
                  <strong>Locate your county clerk's office</strong> - Usually in the county courthouse or government building
                </li>
                <li>
                  <strong>Gather required documents:</strong>
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Original notary bond from bonding company</li>
                    <li>Completed Oath of Office form (from your commission packet)</li>
                    <li>Your commission certificate (bring original + photocopy)</li>
                    <li>Valid photo ID</li>
                  </ul>
                </li>
                <li>
                  <strong>Visit in person</strong> - While some counties accept mail filings, in-person is STRONGLY recommended to ensure timely processing
                </li>
                <li>
                  <strong>Take oath before county clerk</strong> - You'll raise your right hand and swear the oath
                </li>
                <li>
                  <strong>Pay filing fee</strong> - Varies by county, typically $20-50
                </li>
                <li>
                  <strong>Receive filed stamp on your documents</strong> - This is proof you're officially commissioned
                </li>
              </ol>
            </div>

            <p className="text-gray-700 mb-4">
              <strong>Pro tip:</strong> Call your county clerk's office ahead of time to confirm:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Office hours and location</li>
              <li>Accepted payment methods</li>
              <li>Any additional requirements</li>
            </ul>

            <div className="bg-notary-gold bg-opacity-10 border-2 border-notary-gold p-6">
              <h4 className="font-bold text-notary-navy mb-3">🎉 Congratulations!</h4>
              <p className="text-gray-700">
                Once you file your oath and bond, you are officially a commissioned California Notary Public! You can immediately begin performing notarizations.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">What to Do After You're Commissioned</h2>

          <p className="text-gray-700 mb-6">
            You're now a California notary. Here's what to do next:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">1. Set Up Your Business Systems</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Create a Google Business Profile (free, gets you found in "notary near me" searches)</li>
                <li>Order business cards with your name, phone, email, and "California Notary Public"</li>
                <li>Set up payment methods (Venmo, Zelle, Square for credit cards)</li>
                <li>Create a simple pricing structure (see our <Link href="/how-much-to-charge-mobile-notary" className="text-notary-gold hover:underline">pricing guide</Link>)</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">2. Market Your Services</h3>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>List yourself on free sites like Yelp, Bing, Nextdoor (see our <Link href="/free-marketing-sites-notaries" className="text-notary-gold hover:underline">listing site guide</Link>)</li>
                <li>Join local Facebook groups and introduce yourself</li>
                <li>Network with real estate agents, law firms, senior living facilities</li>
                <li>Post on Craigslist under Legal Services</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">3. Consider Loan Signing Certification</h3>
              <p className="text-gray-700 mb-3">
                General notaries often charge less per appointment than loan signing agents. If you are considering that niche, training can help you decide whether it fits.
              </p>
              <p className="text-gray-700">
                Learn more: <Link href="/why-now-is-perfect-time-loan-signing-agent" className="text-notary-gold hover:underline">Why 2026 Is Still a Good Time to Become a Loan Signing Agent</Link>
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">4. Get Your First Client</h3>
              <p className="text-gray-700">
                Start by offering to notarize documents for friends, family, coworkers (charge them - you need the practice and the reviews!). Ask them to leave you a Google review after.
              </p>
              <p className="text-gray-700 mt-3">
                Before you order cards or set up listings, make sure you have one business email you plan to keep. The <Link href="/business-email-for-notaries" className="text-notary-gold hover:underline">business email for notaries guide</Link> walks through that setup.
              </p>
            </div>
          </div>

<div className="bg-gradient-to-r from-notary-navy to-blue-900 text-white p-8 my-12 rounded text-center">
  <h3 className="text-2xl font-bold mb-4">Need a Practical Next Step?</h3>
  <p className="text-lg mb-6">
    Follow our 30-day action plan for new notaries. It gives you a simple day-by-day checklist for getting organized and starting to take appointments.
  </p>
  <Link 
    href="/first-30-days-new-notary"
    className="inline-block bg-notary-gold px-8 py-4 font-bold text-lg transition-opacity hover:opacity-90 rounded"
    style={{ color: '#1a2332' }}
  >
    Read the 30-Day Action Plan
  </Link>
</div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">How to Renew Your California Notary Commission</h2>

          <p className="text-gray-700 mb-6">
            Your California notary commission is valid for 4 years. You can begin the renewal process up to 6 months before your expiration date.
          </p>

          <div className="bg-gray-50 p-6 mb-8 rounded">
            <h3 className="text-xl font-bold text-notary-navy mb-4">Renewal Process (Shorter than Initial)</h3>
            <ol className="list-decimal pl-6 text-gray-700 space-y-3">
              <li>
                <strong>Complete 3-hour refresher course</strong> (instead of 6 hours) - must be done before your current commission expires
              </li>
              <li>
                <strong>Take and pass the exam</strong> - same exam, 70 or more to pass
              </li>
              <li>
                <strong>Complete Live Scan</strong> - background check required again
              </li>
              <li>
                <strong>Receive new commission packet</strong>
              </li>
              <li>
                <strong>Purchase new bond and supplies</strong> (new stamp with updated expiration date)
              </li>
              <li>
                <strong>File oath and bond</strong> - same 30-day deadline
              </li>
            </ol>
          </div>

          <p className="text-gray-700 mb-4">
            <strong>Total renewal cost:</strong> $300-450 (slightly less than initial because the course is shorter)
          </p>

          <p className="text-gray-700 mb-8">
            <strong>Pro tip:</strong> The Secretary of State recommends taking the exam at least six months before your commission expires to avoid a gap. Results are valid for a year, and the new commission is issued no sooner than 30 days before the old one expires.
          </p>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Common Mistakes to Avoid</h2>

          <div className="space-y-4 mb-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h4 className="font-bold text-red-900 mb-2">❌ Missing the 30-Day Filing Deadline</h4>
              <p className="text-gray-700">
                This is the #1 mistake. File your oath and bond IMMEDIATELY when you receive your commission packet. Don't wait until day 29. If you miss it, the commission never takes effect and you have to reapply with a new application, the $20 fee, and new fingerprints. The 30 days can&apos;t be extended.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h4 className="font-bold text-red-900 mb-2">❌ Buying Unauthorized Stamps</h4>
              <p className="text-gray-700">
                Only purchase stamps from manufacturers on the Secretary of State's authorized list (included in your commission packet). Amazon stamps are NOT acceptable and using one can result in discipline.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h4 className="font-bold text-red-900 mb-2">❌ Not Getting E&O Insurance</h4>
              <p className="text-gray-700">
                Your bond protects the public, not you. One lawsuit could wipe out your personal savings. Get E&O insurance ($50-150/year) before your first notarization.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h4 className="font-bold text-red-900 mb-2">❌ Not Studying Enough for the Exam</h4>
              <p className="text-gray-700">
                A fail means a $20 retake and waiting until the next calendar month at the earliest, which pushes your whole timeline back. Study the handbook, take practice exams, and aim for 80%+ on practice tests before the real one.
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 p-6">
              <h4 className="font-bold text-red-900 mb-2">❌ Notarizing for Family Without Proper Procedure</h4>
              <p className="text-gray-700">
                Just because they're family doesn't mean you can skip steps. You CANNOT notarize for anyone with a financial interest in the document. Follow all ID verification and journal requirements - every time.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-notary-navy mt-12 mb-6">Frequently Asked Questions</h2>

          <div className="space-y-6 mb-12">
            
            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How long does it take to become a notary in California?</h3>
              <p className="text-gray-700">
                About three months. The course takes a day or two, exam results take 15-20 business days, and as of December 2026 the Secretary of State was processing applications about eight weeks after the exam date. After your commission starts, you have 30 days to file your oath and bond.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How much does it cost to become a notary in California?</h3>
              <p className="text-gray-700">
                $400-600 total. This includes: 6-hour course ($50-150), exam + application fee ($40), Live Scan fingerprinting ($70-100), notary bond ($40-60), stamp ($25-40), journal ($15-25), and optional E&O insurance ($50-150/year).
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What are the requirements to become a notary in California?</h3>
              <p className="text-gray-700">
                You must be: (1) 18 years or older, (2) a legal California resident, (3) pass a criminal background check, (4) complete a 6-hour approved education course, and (5) pass the state exam with 70% or higher.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How hard is the California notary exam?</h3>
              <p className="text-gray-700">
                Manageable with real preparation. You need a score of 70 or more. A week or two of study with the official Notary Public Handbook and your course&apos;s practice exams is the usual approach, and a fail costs $20 to retake (no more than once per calendar month).
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Can I become a notary if I have a felony?</h3>
              <p className="text-gray-700">
                Possibly. The Secretary of State recommends denial for a felony conviction where fewer than 10 years have passed since probation ended, and for a disqualifying misdemeanor within 5 years. You must disclose every conviction, including dismissed ones, because failing to disclose is itself grounds for denial. Denials can be appealed.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Do I need to be a US citizen to become a California notary?</h3>
              <p className="text-gray-700">
                No, you do not need to be a U.S. citizen. You must be a legal resident of California, but citizenship is not required.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How much can I make as a California notary?</h3>
              <p className="text-gray-700">
                Part-time mobile notaries in California often earn around $1,500-3,000/month. Full-time schedules may go higher, especially when travel fees and more specialized work are part of the mix.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">How long is a California notary commission valid?</h3>
              <p className="text-gray-700">
                4 years. Your commission start and expiration dates are printed on your certificate. To avoid a gap, take the renewal exam at least six months before it expires.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Do I need E&O insurance to become a California notary?</h3>
              <p className="text-gray-700">
                No, E&O (Errors & Omissions) insurance is not legally required in California. However, it is HIGHLY recommended. Your required $15,000 bond protects the public if you make an error - it does not protect you. E&O insurance protects your personal assets. Cost: $50-150/year for $25,000-$100,000 coverage.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What happens if I fail the California notary exam?</h3>
              <p className="text-gray-700">
                You&apos;ll be mailed a fail notice with a retake voucher. The retake fee is $20 (instead of $40), and you can&apos;t take the exam more than once in the same calendar month. If you fail more than once, spend more time with the handbook and your course&apos;s practice exams before booking again.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Can I notarize for family members in California?</h3>
              <p className="text-gray-700">
                Maybe. You can notarize for family members UNLESS you have a financial interest in the transaction. For example, you cannot notarize a deed if you're inheriting property, or notarize a loan document if you're a co-borrower. When in doubt, refer the family member to another notary to avoid any appearance of conflict of interest.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Where can I take the California notary course online?</h3>
              <p className="text-gray-700">
                The California Secretary of State maintains a list of approved education vendors at <a href="https://notaryeducation.sos.ca.gov/" target="_blank" rel="noopener noreferrer" className="text-notary-gold hover:underline">notaryeducation.sos.ca.gov</a>. Popular options include National Notary Association (NNA), Notary Public Underwriters, and Signing Agent Mentor. Courses cost $50-150 and can be completed in 1-2 days at your own pace.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Do I need to pass the exam to get my notary commission?</h3>
              <p className="text-gray-700">
                Yes, passing the state exam with a score of 70% or higher is mandatory. There are no exemptions - even attorneys and government officials must pass the exam to become notaries in California.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">Can I start notarizing immediately after passing my exam?</h3>
              <p className="text-gray-700">
                No. You cannot perform notarizations until you have: (1) received your commission packet from the Secretary of State, (2) purchased your bond and supplies, and (3) filed your oath and bond with the county clerk. Only after filing are you officially commissioned and authorized to notarize.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What is the pass rate for the California notary exam?</h3>
              <p className="text-gray-700">
                The Secretary of State and CPS HR Consulting don&apos;t publish an official pass rate, so treat any number you see online as an estimate. What is official: you need a score of 70 or more, results take 15-20 business days, and a retake costs $20.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded">
              <h3 className="text-xl font-bold text-notary-navy mb-3">What changes for California notaries in 2027?</h3>
              <p className="text-gray-700">
                On January 1, 2027, AB 1597 raises the maximum fee for an acknowledgment or jurat from $15 to $20 per
                signature, and for depositions from $30 to $35. Remote online notarization is still not allowed: SB 696
                takes effect only when the Secretary of State finishes its system, or January 1, 2030 at the latest.
              </p>
            </div>

          </div>

          {/* Final CTA */}
          <div className="bg-notary-navy text-white p-8 my-12 rounded text-center">
            <h3 className="text-2xl font-bold mb-4">Start With the Official Steps</h3>
            <p className="text-lg mb-6">
              Now that you know the complete process, start with Step 1: find an approved 6-hour course and begin the official process.
            </p>
            <a 
              href="https://www.sos.ca.gov/notary/education/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-notary-gold px-8 py-4 font-bold text-lg hover:bg-opacity-90 transition mr-4"
              style={{ color: '#1a2332' }}
            >
              Find Approved Courses
            </a>
            <Link 
              href="/first-30-days-new-notary"
              className="inline-block bg-white text-notary-navy px-8 py-4 font-bold text-lg hover:bg-gray-100 transition border-2 border-notary-gold"
            >
              What to Do After You're Commissioned
            </Link>
          </div>

          <ArticleSignupCta source="california-notary-article" />

          {/* Related Resources */}
          <div className="border-t-2 border-gray-200 pt-8 mt-12">
            <h3 className="text-2xl font-bold text-notary-navy mb-6">Related Resources:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/first-30-days-new-notary" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Your First 30 Days as a Mobile Notary</h4>
                <p className="text-gray-600 text-sm">Day-by-day action plan after you're commissioned</p>
              </Link>
              <Link href="/how-much-to-charge-mobile-notary" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">California Notary Pricing Guide</h4>
                <p className="text-gray-600 text-sm">What to charge for every type of service</p>
              </Link>
              <Link href="/mobile-notary-supplies" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Mobile Notary Supplies Checklist</h4>
                <p className="text-gray-600 text-sm">Everything you need to get started</p>
              </Link>
              <Link href="/why-now-is-perfect-time-loan-signing-agent" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Why Become a Loan Signing Agent</h4>
                <p className="text-gray-600 text-sm">Earn $100-200 per signing vs $15-50</p>
              </Link>
              <Link href="/best-printers-for-notaries" className="block p-6 border-2 border-notary-gold hover:bg-gray-50 transition">
                <h4 className="font-bold text-notary-navy mb-2">Best Printer for Notaries & Loan Signing Agents</h4>
                <p className="text-gray-600 text-sm">The dual-tray printer most working signing agents use</p>
              </Link>
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}
