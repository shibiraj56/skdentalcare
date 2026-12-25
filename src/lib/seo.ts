import { clinic, type ClinicConfig } from '@/config/clinic'
import { seoConfig } from '@/config/seo'
import { siteConfig, type SiteConfig } from '@/config/site'

export type SeoMetadata = {
  title: string
  description: string
  robots: string
  canonicalUrl: string | null
  openGraphImageUrl: string | null
  structuredData: Record<string, unknown> | null
}

function normalizeOrigin(value: string | null) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.origin
  } catch {
    return null
  }
}

export function getSeoMetadata(
  site: SiteConfig = siteConfig,
  clinicConfig: ClinicConfig = clinic,
): SeoMetadata {
  const productionReady =
    site.mode === 'production' &&
    site.productionIndexing &&
    site.clientApproval &&
    site.privacyNoticeApproved
  const origin = productionReady ? normalizeOrigin(site.productionDomain) : null
  const canonicalUrl = origin ? `${origin}/` : null
  const openGraphImageUrl = origin ? `${origin}${seoConfig.openGraphImagePath}` : null

  return {
    title: seoConfig.title,
    description: seoConfig.description,
    robots: productionReady ? 'index, follow' : 'noindex, nofollow, noarchive',
    canonicalUrl,
    openGraphImageUrl,
    structuredData: productionReady ? buildStructuredData(clinicConfig, canonicalUrl) : null,
  }
}

export function buildSitemapXml(site: SiteConfig = siteConfig) {
  const origin =
    site.mode === 'production' && site.productionIndexing
      ? normalizeOrigin(site.productionDomain)
      : null
  const urls = origin ? `<url><loc>${origin}/</loc></url>` : ''
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`
}

export function buildStructuredData(clinicConfig: ClinicConfig, canonicalUrl: string | null) {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinicConfig.name,
    description: seoConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinicConfig.location.address,
      addressLocality: 'Tiruppur',
      addressRegion: 'Tamil Nadu',
      postalCode: '641605',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: clinicConfig.location.latitude,
      longitude: clinicConfig.location.longitude,
    },
  }

  if (canonicalUrl) {
    data.url = canonicalUrl
    data.logo = `${canonicalUrl}images/logo.png`
  }
  if (clinicConfig.contact.phone) data.telephone = clinicConfig.contact.phone

  return data
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string | null) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!content) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

function upsertLink(rel: string, href: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!href) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.append(element)
  }
  element.href = href
}

export function applySeoMetadata(
  site: SiteConfig = siteConfig,
  clinicConfig: ClinicConfig = clinic,
) {
  const metadata = getSeoMetadata(site, clinicConfig)
  document.documentElement.lang = 'en'
  document.title = metadata.title
  upsertMeta('name', 'description', metadata.description)
  upsertMeta('name', 'robots', metadata.robots)
  upsertMeta('name', 'theme-color', seoConfig.themeColor)
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:title', metadata.title)
  upsertMeta('property', 'og:description', metadata.description)
  upsertMeta('property', 'og:url', metadata.canonicalUrl)
  upsertMeta('property', 'og:image', metadata.openGraphImageUrl)
  upsertMeta('name', 'twitter:card', metadata.openGraphImageUrl ? 'summary' : null)
  upsertMeta('name', 'twitter:title', metadata.openGraphImageUrl ? metadata.title : null)
  upsertMeta(
    'name',
    'twitter:description',
    metadata.openGraphImageUrl ? metadata.description : null,
  )
  upsertMeta('name', 'twitter:image', metadata.openGraphImageUrl)
  upsertLink('canonical', metadata.canonicalUrl)

  const existingSchema = document.head.querySelector<HTMLScriptElement>(
    'script[data-seo-structured-data="true"]',
  )
  existingSchema?.remove()
  if (metadata.structuredData) {
    const schema = document.createElement('script')
    schema.type = 'application/ld+json'
    schema.dataset.seoStructuredData = 'true'
    schema.textContent = JSON.stringify(metadata.structuredData)
    document.head.append(schema)
  }

  return metadata
}
