export type SiteMode = 'demo' | 'production'

export type SiteConfig = {
  mode: SiteMode
  demoLabel: string
  productionIndexing: boolean
  productionDomain: string | null
  whatsappEnabled: boolean
  collectsPatientData: boolean
  privacyNoticeApproved: boolean
  clientApproval: boolean
}

export const siteConfig: SiteConfig = {
  mode: 'demo',
  demoLabel: 'Private client demo · illustrative content is clearly labelled',
  productionIndexing: false,
  productionDomain: null,
  whatsappEnabled: false,
  collectsPatientData: false,
  privacyNoticeApproved: false,
  clientApproval: false,
} as const

export const isDemoMode = siteConfig.mode === 'demo'
