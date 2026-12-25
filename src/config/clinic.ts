export type ClinicFieldStatus = 'verified' | 'externally-published' | 'pending'

export const clinic = {
  name: 'SK Dental Care',
  logoPath: '/images/logo.png',
  speciality: 'Dental care',
  status: 'research foundation',
  location: {
    mapUrl: 'https://maps.app.goo.gl/EnytmhA37KW9bnJ19',
    latitude: 11.2074936,
    longitude: 77.3593772,
    address: 'Arulpram Bus Stop, Palladam Main Road, Tiruppur, Tamil Nadu 641605, India',
  },
  contact: {
    phone: '+91 94895 40402',
    whatsapp: null as string | null,
    email: 'skdentalcare16@gmail.com',
  },
  whatsapp: {
    officialNumber: null as string | null,
    officialNumberVerified: false,
    enabled: false,
    approvedDemoNumber: null as string | null,
    approvedDemoNumberLabel: null as string | null,
  },
  openingHours: null as string | null,
  doctors: [] as Array<{ name: string; qualifications: string }>,
  services: [] as string[],
  languageReadiness: ['English', 'Tamil'],
  contentStatus: {
    name: 'verified' as ClinicFieldStatus,
    location: 'externally-published' as ClinicFieldStatus,
    phone: 'externally-published' as ClinicFieldStatus,
    email: 'externally-published' as ClinicFieldStatus,
    whatsapp: 'pending' as ClinicFieldStatus,
    openingHours: 'pending' as ClinicFieldStatus,
    doctors: 'pending' as ClinicFieldStatus,
    services: 'pending' as ClinicFieldStatus,
  },
} as const

export type ClinicConfig = Omit<typeof clinic, 'whatsapp'> & {
  whatsapp: {
    officialNumber: string | null
    officialNumberVerified: boolean
    enabled: boolean
    approvedDemoNumber: string | null
    approvedDemoNumberLabel: string | null
  }
}
