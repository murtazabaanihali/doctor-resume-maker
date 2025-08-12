import type { DoctorProfile } from "@/types/doctor"
import { Mail, Phone, MapPin, Calendar, Award, GraduationCap, Globe, User, Briefcase } from "lucide-react"

interface MedicalExecutiveProps {
  profile: DoctorProfile
}

export function MedicalExecutiveTemplate({ profile }: MedicalExecutiveProps) {
  return (
    <div className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none min-h-[297mm] print:min-h-0">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white p-6">
        <div className="flex items-center gap-6">
          <div className="w-28 h-28 bg-white/20 rounded-xl flex items-center justify-center text-2xl font-bold overflow-hidden border-4 border-white/30 shadow-lg">
            {profile.profileImage ? (
              <img
                src={profile.profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <User className="w-12 h-12 text-white" />
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">
              Dr. {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-xl text-emerald-100 mb-4 capitalize">
              {profile.specialization?.replace("-", " ")} 
              {profile.yearsOfExperience && (
                <span className="ml-2">• {profile.yearsOfExperience} Years Experience</span>
              )}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{profile.city}, {profile.state}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Executive Summary */}
        {profile.professionalSummary && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-emerald-200 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              Executive Summary
            </h2>
            <p className="text-gray-700 leading-relaxed text-justify bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-600">
              {profile.professionalSummary}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Experience */}
            {profile.workExperience.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-emerald-200 flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  Professional Experience
                </h2>
                <div className="space-y-6">
                  {profile.workExperience.map((work) => (
                    <div key={work.id} className="relative pl-6 border-l-4 border-emerald-200">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-emerald-600 rounded-full"></div>
                      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800 mb-1">{work.position}</h3>
                            <p className="text-emerald-600 font-semibold text-base mb-1">{work.institution}</p>
                            <p className="text-sm text-gray-600">{work.location}</p>
                          </div>
                          <div className="text-sm text-gray-500 flex items-center gap-1 mt-2 sm:mt-0 bg-gray-50 px-3 py-1 rounded-full">
                            <Calendar className="w-4 h-4" />
                            <span className="whitespace-nowrap font-medium">
                              {work.startDate} - {work.current ? "Present" : work.endDate}
                            </span>
                          </div>
                        </div>
                        {work.responsibilities.length > 0 && (
                          <ul className="text-sm text-gray-700 space-y-2 mt-4">
                            {work.responsibilities
                              .filter((r) => r.trim())
                              .map((resp, index) => (
                                <li key={index} className="flex items-start gap-3">
                                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></span>
                                  <span className="leading-relaxed">{resp}</span>
                                </li>
                              ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education & Training */}
            {profile.education.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-emerald-200 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-emerald-600" />
                  Education & Training
                </h2>
                <div className="space-y-4">
                  {profile.education.map((edu) => (
                    <div key={edu.id} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800 mb-1">{edu.degree}</h3>
                          <p className="text-emerald-600 font-semibold mb-1">{edu.institution}</p>
                          <p className="text-sm text-gray-600">{edu.fieldOfStudy}</p>
                          {edu.honors && (
                            <p className="text-sm text-emerald-700 mt-2 bg-emerald-50 px-2 py-1 rounded inline-block">
                              <span className="font-medium">Honors:</span> {edu.honors}
                            </p>
                          )}
                        </div>
                        <div className="text-sm text-gray-500 font-semibold bg-gray-50 px-3 py-1 rounded-full mt-2 sm:mt-0">
                          {edu.graduationYear}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Core Competencies */}
            {(profile.clinicalSkills.length > 0 || profile.technicalSkills.length > 0) && (
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-5 rounded-lg border border-emerald-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Core Competencies</h3>
                <div className="space-y-4">
                  {profile.clinicalSkills.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-emerald-700 mb-3 text-sm uppercase tracking-wide">Clinical Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.clinicalSkills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-white text-emerald-700 border border-emerald-300 px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {profile.technicalSkills.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-emerald-700 mb-3 text-sm uppercase tracking-wide">Technical Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {profile.technicalSkills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-white text-emerald-700 border border-emerald-300 px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Languages */}
            {profile.languages.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-600" />
                  Languages
                </h3>
                <div className="space-y-3">
                  {profile.languages.map((lang, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{lang.language}</span>
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-medium">
                        {lang.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Medical Licenses */}
            {profile.licenses.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Medical Licenses</h3>
                <div className="space-y-3">
                  {profile.licenses.map((license) => (
                    <div key={license.id} className="bg-gray-50 p-3 rounded-lg border-l-4 border-emerald-500">
                      <div className="font-semibold text-gray-800 text-sm">{license.licenseName}</div>
                      <div className="text-gray-600 text-sm">{license.issuingState}</div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-emerald-600 text-xs font-medium bg-emerald-100 px-2 py-0.5 rounded">
                          {license.status}
                        </span>
                        {license.licenseNumber && (
                          <span className="text-gray-500 text-xs">#{license.licenseNumber}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Professional Memberships */}
            {profile.professionalMemberships.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Professional Memberships</h3>
                <div className="space-y-2">
                  {profile.professionalMemberships.map((membership, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 leading-relaxed">{membership}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
