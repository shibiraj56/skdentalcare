import type { LucideIcon } from 'lucide-react'
import {
  Baby,
  Brush,
  CircleDot,
  HeartPulse,
  ScanFace,
  Sparkles,
  Stethoscope,
  WandSparkles,
} from 'lucide-react'

export type TreatmentItem = {
  title: string
  description: string
  icon: LucideIcon
  verificationStatus: 'illustrative' | 'verified'
  visibleInDemo: boolean
  visibleInProduction: boolean
}

export const treatmentItems: TreatmentItem[] = [
  {
    title: 'General consultation',
    description:
      'A first conversation to understand what brings you in and what you would like to discuss.',
    icon: Stethoscope,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Teeth cleaning',
    description: 'A placeholder category for preventive conversations and routine oral care.',
    icon: Brush,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Restorative dentistry',
    description: 'An illustrative category reserved for approved treatment information.',
    icon: CircleDot,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Root canal treatment',
    description: 'A future content slot, to be published only if the clinic confirms availability.',
    icon: HeartPulse,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Orthodontics',
    description: 'A future content slot for approved alignment and bite-related information.',
    icon: ScanFace,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Cosmetic dentistry',
    description: 'A future content slot for approved smile-focused care information.',
    icon: Sparkles,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Dental implants',
    description: 'A future content slot, subject to clinic verification and approved copy.',
    icon: WandSparkles,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
  {
    title: 'Pediatric dentistry',
    description: 'A future content slot for child-friendly care information, pending confirmation.',
    icon: Baby,
    verificationStatus: 'illustrative',
    visibleInDemo: true,
    visibleInProduction: false,
  },
]
