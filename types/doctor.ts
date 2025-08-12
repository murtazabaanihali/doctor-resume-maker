export interface DoctorProfile {
  // Personal Information
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  profileImage?: string

  // Professional Summary
  professionalSummary: string
  specialization: string
  yearsOfExperience: number

  // Education
  education: Education[]

  // Work Experience
  workExperience: WorkExperience[]

  // Medical Licenses & Certifications
  licenses: License[]
  certifications: Certification[]

  // Skills
  clinicalSkills: string[]
  technicalSkills: string[]
  languages: Language[]

  // Additional Information
  publications: Publication[]
  awards: Award[]
  volunteerWork: VolunteerWork[]
  professionalMemberships: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  fieldOfStudy: string
  graduationYear: number
  gpa?: string
  honors?: string
}

export interface WorkExperience {
  id: string
  position: string
  institution: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  responsibilities: string[]
  achievements: string[]
}

export interface License {
  id: string
  licenseName: string
  licenseNumber: string
  issuingState: string
  issueDate: string
  expirationDate: string
  status: "Active" | "Expired" | "Pending"
}

export interface Certification {
  id: string
  certificationName: string
  issuingOrganization: string
  issueDate: string
  expirationDate?: string
  credentialId?: string
}

export interface Language {
  language: string
  proficiency: "Native" | "Fluent" | "Conversational" | "Basic"
}

export interface Publication {
  id: string
  title: string
  journal: string
  publicationDate: string
  authors: string[]
  doi?: string
}

export interface Award {
  id: string
  awardName: string
  issuingOrganization: string
  dateReceived: string
  description?: string
}

export interface VolunteerWork {
  id: string
  organization: string
  role: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}
