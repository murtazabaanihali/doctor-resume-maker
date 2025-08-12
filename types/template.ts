export interface ResumeTemplate {
  id: string
  name: string
  description: string
  category: "modern" | "classic" | "creative" | "minimal"
  previewImage: string
  features: string[]
  isPopular?: boolean
  isPremium?: boolean
}

export interface TemplateConfig {
  colors: {
    primary: string
    secondary: string
    accent: string
    text: string
    background: string
  }
  fonts: {
    heading: string
    body: string
  }
  layout: "single-column" | "two-column" | "three-column"
  sections: {
    showPhoto: boolean
    showSummary: boolean
    showSkills: boolean
    showCertifications: boolean
    showPublications: boolean
  }
}
