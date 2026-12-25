export type DoctorProfile = {
  name: string
  photograph?: string
  qualifications: string
  specialization: string
  registrationDetails: string
  biography: string
  verificationStatus: 'pending' | 'verified'
}

// Deliberately empty until the clinic supplies and approves doctor information.
export const doctorProfiles: DoctorProfile[] = []
