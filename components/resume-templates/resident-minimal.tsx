import type { DoctorProfile } from "@/types/doctor"
import { Mail, Phone, MapPin, Calendar, GraduationCap, Award } from "lucide-react"

interface ResidentMinimalProps {
  profile: DoctorProfile
}

export function ResidentMinimalTemplate({ profile }: ResidentMinimalProps) {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg print:shadow-none p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">
          {profile.firstName} {profile.lastName}
        </h1>
        <p className="text-lg text-gray-600 mb-4 capitalize">
          {profile.specialization?.replace("-", " ")} • {profile.yearsOfExperience} Years Experience
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            {profile.email}
          </div>
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            {profile.phone}
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {profile.city}, {profile.state}
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {profile.professionalSummary && (
        <div className="mb-6">
          <p className="text-gray-700 leading-relaxed italic border-l-4 border-blue-500 pl-4">
            {profile.professionalSummary}
          </p>
        </div>
      )}

      {/* Education - Prominent for residents */}
      {profile.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            Education & Training
          </h2>
          <div className="space-y-4">
            {profile.education.map((edu) => (
              <div key={edu.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                    <p className="text-blue-600 font-medium">{edu.institution}</p>
                    <p className="text-gray-600">{edu.fieldOfStudy}</p>
                    {edu.honors && <p className="text-sm text-gray-700 mt-1 font-medium">{edu.honors}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-700">{edu.graduationYear}</p>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clinical Experience */}
      {profile.workExperience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Clinical Experience
          </h2>
          <div className="space-y-4">
            {profile.workExperience.map((work) => (
              <div key={work.id} className="border-l-2 border-blue-500 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-800">{work.position}</h3>
                    <p className="text-blue-600">{work.institution}</p>
                    <p className="text-sm text-gray-600">{work.location}</p>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {work.startDate} - {work.current ? "Present" : work.endDate}
                  </p>
                </div>
                {work.responsibilities.length > 0 && (
                  <ul className="text-sm text-gray-700 space-y-1">
                    {work.responsibilities
                      .filter((r) => r.trim())
                      .slice(0, 3)
                      .map((resp, index) => (
                        <li key={index}>• {resp}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Licenses - Compact layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Clinical Skills */}
        {profile.clinicalSkills.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Clinical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.clinicalSkills.slice(0, 8).map((skill, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                  {skill}
                </span>
              ))}
              {profile.clinicalSkills.length > 8 && (
                <span className="text-xs text-gray-500">+{profile.clinicalSkills.length - 8} more</span>
              )}
            </div>
          </div>
        )}

        {/* Licenses */}
        {profile.licenses.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Medical Licenses</h3>
            <div className="space-y-2">
              {profile.licenses.map((license) => (
                <div key={license.id} className="text-sm">
                  <p className="font-medium text-gray-800">{license.licenseName}</p>
                  <p className="text-gray-600">
                    {license.issuingState} • {license.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Technical Skills */}
      {profile.technicalSkills.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">Technical Proficiencies</h3>
          <div className="flex flex-wrap gap-2">
            {profile.technicalSkills.map((skill, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Professional Memberships */}
      {profile.professionalMemberships.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-3">Professional Memberships</h3>
          <div className="text-sm text-gray-700">{profile.professionalMemberships.join(" • ")}</div>
        </div>
      )}
    </div>
  )
}
