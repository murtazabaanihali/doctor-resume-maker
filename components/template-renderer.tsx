import type { DoctorProfile } from "@/types/doctor"
import { MedicalModernTemplate } from "./resume-templates/medical-modern"
import { ClinicalClassicTemplate } from "./resume-templates/clinical-classic"
import { ResidentMinimalTemplate } from "./resume-templates/resident-minimal"
import { ProfessionalSidebarTemplate } from "./resume-templates/professional-sidebar"
import { MedicalExecutiveTemplate } from "./resume-templates/medical-executive"
import { AcademicResearchTemplate } from "./resume-templates/academic-research"

interface TemplateRendererProps {
  templateId: string
  profile: DoctorProfile
}

export function TemplateRenderer({ templateId, profile }: TemplateRendererProps) {
  switch (templateId) {
    case "medical-modern":
      return <MedicalModernTemplate profile={profile} />
    case "clinical-classic":
      return <ClinicalClassicTemplate profile={profile} />
    case "resident-minimal":
      return <ResidentMinimalTemplate profile={profile} />
    case "professional-sidebar":
      return <ProfessionalSidebarTemplate profile={profile} />
    case "medical-executive":
      return <MedicalExecutiveTemplate profile={profile} />
    case "academic-research":
      return <AcademicResearchTemplate profile={profile} />
    case "specialist-premium":
      return <MedicalModernTemplate profile={profile} />
    case "surgeon-bold":
      return <ClinicalClassicTemplate profile={profile} />
    case "academic-detailed":
      return <AcademicResearchTemplate profile={profile} />
    default:
      return <MedicalModernTemplate profile={profile} />
  }
}
