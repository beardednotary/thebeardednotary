import { MetadataRoute } from 'next'
import { stateMarketData } from '../lib/stateMarketData'
import { PRIME_DEALS_PATH, PRIME_DEALS_UPDATED } from '../lib/primeDay'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://thebeardednotary.com'

  const routes: Array<{
    path: string
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
    priority: number
    lastModified: Date
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1, lastModified: new Date('2026-12-25') },
    { path: '/about', changeFrequency: 'monthly', priority: 0.7, lastModified: new Date('2026-09-06') },
    { path: '/best-printers-for-notaries', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date('2026-12-08') },
    { path: '/best-portable-printers-for-notaries', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date('2026-12-08') },
    { path: '/best-scanners-for-notaries', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date('2026-12-08') },
    { path: '/how-much-to-charge-mobile-notary', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date('2026-12-25') },
    { path: '/business-email-for-notaries', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-07-29') },
    { path: '/payment-methods-for-notaries', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-07-29') },
    { path: '/first-30-days-new-notary', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-07-17') },
    { path: '/smart-money-management-for-notaries', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-08-19') },
    { path: '/mileage-tracking-for-notaries', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-08-19') },
    { path: '/notary-tax-deductions', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-21') },
    { path: '/signing-offer-calculator', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-08') },
    { path: '/notary-price-list-maker', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-25') },
    { path: '/rescission-calendar-for-notaries', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-19') },
    { path: '/notary-eo-insurance', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-09-15') },
    { path: '/free-marketing-sites-notaries', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-12-25') },
    { path: '/target-industries-for-notaries', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-07-17') },
    { path: '/document-types-notaries-glossary', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-07-17') },
    { path: '/how-to-become-a-notary-in-california', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-12-19') },
    { path: '/cost-to-become-a-notary-in-california', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-19') },
    { path: '/how-to-pass-california-notary-exam', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-07-19') },
    { path: '/notary-public-vs-loan-signing-agent', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-07-20') },
    { path: '/essential-notary-books', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-07-15') },
    { path: '/mobile-notary-supplies', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-12-08') },
    { path: '/notary-business-resources', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-07-17') },
    { path: '/why-now-is-perfect-time-loan-signing-agent', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-07-17') },
    { path: '/mobile-notary-fees', changeFrequency: 'monthly', priority: 0.8, lastModified: new Date('2026-12-19') },
    { path: '/mobile-notary-cost', changeFrequency: 'monthly', priority: 0.9, lastModified: new Date('2026-12-19') },
    { path: PRIME_DEALS_PATH, changeFrequency: 'weekly', priority: 0.8, lastModified: new Date(PRIME_DEALS_UPDATED) },
  ]

  const stateRoutes = stateMarketData.map((state) => ({
    path: `/mobile-notary-fees/${state.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
    lastModified: new Date('2026-12-19'),
  }))

  return [...routes, ...stateRoutes].map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
