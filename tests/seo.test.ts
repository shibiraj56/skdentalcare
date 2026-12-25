import { describe, expect, it } from 'vitest'
import { buildSitemapXml, buildStructuredData, getSeoMetadata } from '@/lib/seo'
import type { SiteConfig } from '@/config/site'
import { clinic } from '@/config/clinic'

const productionConfig: SiteConfig = {
  mode: 'production',
  demoLabel: '',
  productionIndexing: true,
  productionDomain: 'https://clinic.example',
  whatsappEnabled: false,
  collectsPatientData: false,
  privacyNoticeApproved: true,
  clientApproval: true,
}

describe('SEO safeguards', () => {
  it('keeps the private demo noindex and without canonical or structured data', () => {
    const metadata = getSeoMetadata()
    expect(metadata.robots).toBe('noindex, nofollow, noarchive')
    expect(metadata.canonicalUrl).toBeNull()
    expect(metadata.structuredData).toBeNull()
  })

  it('generates production metadata only after explicit activation', () => {
    const metadata = getSeoMetadata(productionConfig, clinic)
    expect(metadata.robots).toBe('index, follow')
    expect(metadata.canonicalUrl).toBe('https://clinic.example/')
    expect(metadata.openGraphImageUrl).toBe('https://clinic.example/images/logo.png')
    expect(metadata.structuredData?.['@type']).toBe('Dentist')
  })

  it('keeps structured data JSON serializable and free of unverified fields', () => {
    const structuredData = buildStructuredData(clinic, 'https://clinic.example/')
    expect(() => JSON.stringify(structuredData)).not.toThrow()
    expect(structuredData).not.toHaveProperty('aggregateRating')
    expect(structuredData).not.toHaveProperty('openingHours')
    expect(structuredData.geo).toEqual({
      '@type': 'GeoCoordinates',
      latitude: 11.2074936,
      longitude: 77.3593772,
    })
  })

  it('keeps the demo sitemap empty and only emits a production URL when approved', () => {
    expect(buildSitemapXml()).not.toContain('<loc>')
    expect(buildSitemapXml(productionConfig)).toContain('<loc>https://clinic.example/</loc>')
  })
})
