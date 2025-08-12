import type { DoctorProfile } from "@/types/doctor"
import { Mail, Phone, MapPin, User, GraduationCap, Briefcase, Award, Stethoscope, Users } from "lucide-react"

interface ClinicalClassicProps {
  profile: DoctorProfile
}

export function ClinicalClassicTemplate({ profile }: ClinicalClassicProps) {
  return (
    <div className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none min-h-[297mm] print:min-h-0 p-8">
      {/* Header */}
      <div className="text-center mb-8 border-b-4 border-gray-800 pb-8">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-xl font-bold text-gray-600 overflow-hidden border-2 border-gray-300">
            {profile.profileImage ? (
              <img
                src={profile.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-8 h-8" />
            )}
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {profile.firstName} {profile.lastName}, MD
        </h1>
        <p className="text-xl text-gray-600 mb-4 capitalize">
          {profile.specialization?.replace("-", " ")} Physician
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span>{profile.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>{profile.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span>{profile.city}, {profile.state} {profile.zipCode}</span>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {profile.professionalSummary && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wider border-b-2 border-gray-400 pb-2 flex items-center gap-2">
            <Stethoscope className="w-5 h-5" />
            Professional Summary
          </h2>
          <div className="bg-gray-50 border-l-4 border-gray-600 p-4 rounded-r-lg">
            <p className="text-gray-700 leading-relaxed text-justify">
              {profile.professionalSummary}
            </p>
          </div>
        </div>
      )}

      {/* Education */}
      {profile.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-wider border-b-2 border-gray-400 pb-2 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Education
          </h2>
          <div className="space-y-5">
            {profile.education.map((edu) => (
              <div key={edu.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{edu.degree}</h3>
                    <p className="text-gray-700 font-semibold text-base mb-1">{edu.institution}</p>
                    <p className="text-gray-600 mb-1">{edu.fieldOfStudy}</p>
                    {edu.honors && (
                      <p className="text-gray-600 italic bg-gray-50 px-2 py-1 rounded inline-block text-sm">
                        {edu.honors}
                      </p>
                    )}
                  </div>
                  <div className="text-right text-gray-600 mt-2 sm:mt-0">
                    <p className="font-bold text-lg bg-gray-100 px-3 py-1 rounded">{edu.graduationYear}</p>
                    {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Professional Experience */}
      {profile.workExperience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-wider border-b-2 border-gray-400 pb-2 flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            Professional Experience
          </h2>
          <div className="space-y-6">
            {profile.workExperience.map((work) => (
              <div key={work.id} className="relative pl-6 border-l-4 border-gray-300">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-gray-600 rounded-full"></div>
                <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{work.position}</h3>
                      <p className="text-gray-700 font-semibold text-base mb-1">{work.institution}</p>
                      <p className="text-gray-600">{work.location}</p>
                    </div>
                    <div className="text-right text-gray-600 mt-2 sm:mt-0">
                      <p className="font-semibold bg-gray-100 px-3 py-1 rounded text-sm">
                        {work.startDate} - {work.current ? "Present" : work.endDate}
                      </p>
                    </div>
                  </div>
                  {work.responsibilities.length > 0 && (
                    <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-700 mb-3 text-sm uppercase tracking-wide">
                        Key Responsibilities
                      </h4>
                      <ul className="text-gray-700 space-y-2">
                        {work.responsibilities
                          .filter((r) => r.trim())
                          .map((resp, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full mt-2 flex-shrink-0"></span>
                              <span className="leading-relaxed text-sm">{resp}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Medical Licenses & Certifications */}
      {profile.licenses.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 uppercase tracking-wider border-b-2 border-gray-400 pb-2 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Medical Licenses & Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.licenses.map((license) => (
              <div key={license.id} className="border-2 border-gray-300 bg-gray-50 p-4 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-800 text-base mb-2">{license.licenseName}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p className="flex justify-between">
                    <span className="font-medium">License #:</span>
                    <span className="font-mono">{license.licenseNumber}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-medium">State:</span>
                    <span>{license.issuingState}</span>
                  </p>
                  <div className="flex justify-between items-center pt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      license.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {license.status}
                    </span>
                    {license.expirationDate && (
                      <span className="text-xs text-gray-500">
                        Expires: {license.expirationDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {profile.clinicalSkills.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wider border-b-2 border-gray-400 pb-2">
              Clinical Skills
            </h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="text-gray-700 space-y-2">
                {profile.clinicalSkills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm leading-relaxed">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {profile.technicalSkills.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wider border-b-2 border-gray-400 pb-2">
              Technical Skills
            </h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="text-gray-700 space-y-2">
                {profile.technicalSkills.map((skill, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm leading-relaxed">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Professional Memberships */}
      {profile.professionalMemberships.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wider border-b-2 border-gray-400 pb-2 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Professional Memberships
          </h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <ul className="text-gray-700 space-y-2">
              {profile.professionalMemberships.map((membership, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-sm leading-relaxed">{membership}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Languages Section */}
      {profile.languages.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 uppercase tracking-wider border-b-2 border-gray-400 pb-2">
            Languages
          </h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {profile.languages.map((lang, index) => (
                <div key={index} className="flex justify-between items-center bg-white p-2 rounded border">
                  <span className="text-gray-700 font-medium text-sm">{lang.language}</span>
                  <span className="bg-gray-200 text-gray-800 px-2 py-0.5 rounded text-xs font-medium">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
